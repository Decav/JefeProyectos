const fs = require("node:fs");
const path = require("node:path");

class JsonTtlCache {
  /**
   * @param {object} options
   * @param {string} [options.filePath]
   * @param {number} [options.defaultTtlMs]
   * @param {number} [options.persistDebounceMs]
   */
  constructor({
    filePath = null,
    defaultTtlMs = 60 * 60 * 1000,
    persistDebounceMs = 250
  } = {}) {
    this.filePath = filePath;
    this.defaultTtlMs = defaultTtlMs;
    this.persistDebounceMs = persistDebounceMs;
    this.store = new Map();
    this._persistTimer = null;

    if (this.filePath) {
      this._loadFromDisk();
    }
  }

  _loadFromDisk() {
    try {
      if (!fs.existsSync(this.filePath)) return;
      const raw = fs.readFileSync(this.filePath, "utf8");
      if (!raw.trim()) return;
      const parsed = JSON.parse(raw);
      const now = Date.now();
      for (const [key, entry] of Object.entries(parsed)) {
        if (entry && typeof entry.expiresAt === "number" && entry.expiresAt > now) {
          this.store.set(key, entry);
        }
      }
    } catch {
      // Ignore corrupt or unreadable cache files on startup.
    }
  }

  _schedulePersist() {
    if (!this.filePath) return;
    if (this._persistTimer) {
      clearTimeout(this._persistTimer);
    }
    this._persistTimer = setTimeout(() => {
      this._persistTimer = null;
      this.flushSync();
    }, this.persistDebounceMs);

    if (typeof this._persistTimer.unref === "function") {
      this._persistTimer.unref();
    }
  }

  /**
   * Retrieves a cached value if it exists and has not expired.
   * @param {string} key
   * @returns {any | null}
   */
  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;

    if (Date.now() >= entry.expiresAt) {
      this.store.delete(key);
      this._schedulePersist();
      return null;
    }

    return entry.value;
  }

  /**
   * Stores a value with a TTL in milliseconds.
   * @param {string} key
   * @param {any} value
   * @param {number} [ttlMs]
   */
  set(key, value, ttlMs = this.defaultTtlMs) {
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs
    });
    this._schedulePersist();
  }

  /**
   * Removes expired entries and persists the cache immediately to disk.
   */
  flushSync() {
    if (!this.filePath) return;
    try {
      const now = Date.now();
      const serializable = {};
      for (const [key, entry] of this.store.entries()) {
        if (entry.expiresAt > now) {
          serializable[key] = entry;
        } else {
          this.store.delete(key);
        }
      }
      fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
      fs.writeFileSync(this.filePath, JSON.stringify(serializable, null, 2), "utf8");
    } catch {
      // Fail gracefully if filesystem is read-only.
    }
  }

  clear() {
    this.store.clear();
    if (this._persistTimer) {
      clearTimeout(this._persistTimer);
      this._persistTimer = null;
    }
    this.flushSync();
  }
}

module.exports = { JsonTtlCache };
