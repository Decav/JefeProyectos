const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { buildVideos, parseVideoId, SERIES_ID } = require("../src/data/episodes");
const { isExactChapterMatch, formatDuration } = require("../src/services/dailymotion");
const { JsonTtlCache } = require("../src/services/cache");
const { createAddonInterface } = require("../src/addon");
const { createApp } = require("../index");

test("episodes: builds 312 episodes across 2 seasons and parses video IDs", () => {
  const videos = buildVideos();
  assert.equal(videos.length, 312);
  assert.equal(videos[0].id, "pnp:1:1");
  assert.equal(videos[235].id, "pnp:1:236");
  assert.equal(videos[236].id, "pnp:2:1");
  assert.equal(videos[311].id, "pnp:2:76");

  assert.deepEqual(parseVideoId("pnp:1:2"), { season: 1, episode: 2, correlative: 2 });
  assert.deepEqual(parseVideoId("tt6645602:1:134"), { season: 1, episode: 134, correlative: 134 });
  assert.deepEqual(parseVideoId("pnp:2:1"), { season: 2, episode: 1, correlative: 237 });
  assert.deepEqual(parseVideoId("pnp:2:76"), { season: 2, episode: 76, correlative: 312 });

  assert.equal(parseVideoId("pnp:0:1"), null);
  assert.equal(parseVideoId("pnp:1:237"), null);
  assert.equal(parseVideoId("pnp:3:1"), null);
  assert.equal(parseVideoId("tt123456"), null);
});

test("dailymotion: strict chapter regex avoids false positives", () => {
  assert.equal(isExactChapterMatch("Perdona Nuestros Pecados Capítulo 2", 2), true);
  assert.equal(isExactChapterMatch("Perdona nuestros pecados cap 02 completo", 2), true);
  assert.equal(isExactChapterMatch("PNP Episodio 2 Mega", 2), true);

  assert.equal(isExactChapterMatch("Perdona Nuestros Pecados Capítulo 20", 2), false);
  assert.equal(isExactChapterMatch("Perdona Nuestros Pecados Capítulo 200", 2), false);
  assert.equal(isExactChapterMatch("Perdona Nuestros Pecados Capítulo 12", 2), false);
  assert.equal(
    isExactChapterMatch("Perdona Nuestros Pecados Temporada 2 Capítulo 20", 2),
    false
  );
  assert.equal(
    isExactChapterMatch("Perdona Nuestros Pecados Avance Capítulo 2", 2),
    false
  );
  assert.equal(formatDuration(2705), "45:05");
  assert.equal(formatDuration(3661), "1:01:01");
});

test("cache: stores, expires by TTL, and persists to JSON", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pnp-cache-"));
  const cacheFile = path.join(tmpDir, "cache.json");

  const cache = new JsonTtlCache({ filePath: cacheFile, defaultTtlMs: 5000 });
  cache.set("k1", { ok: true }, 5000);
  cache.set("k2", { temp: true }, 20);
  cache.flushSync();

  assert.deepEqual(cache.get("k1"), { ok: true });

  await new Promise((r) => setTimeout(r, 40));
  assert.equal(cache.get("k2"), null);

  const reloaded = new JsonTtlCache({ filePath: cacheFile, defaultTtlMs: 5000 });
  assert.deepEqual(reloaded.get("k1"), { ok: true });
  assert.equal(reloaded.get("k2"), null);

  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test("addon: stream handler resolves and caches candidates", async () => {
  let searchCalls = 0;
  let resolveCalls = 0;

  const addon = createAddonInterface({
    baseUrl: "http://127.0.0.1:7000",
    searchCache: new JsonTtlCache({ defaultTtlMs: 60000 }),
    streamCache: new JsonTtlCache({ defaultTtlMs: 60000 }),
    searchFn: async (chapter) => {
      searchCalls += 1;
      assert.equal(chapter, 2);
      return [
        {
          id: "x8abc12",
          title: "Perdona Nuestros Pecados Capítulo 2",
          duration: 2700,
          channel: "MegaNovelas"
        }
      ];
    },
    resolveFn: async (videoId) => {
      resolveCalls += 1;
      assert.equal(videoId, "x8abc12");
      return { url: "https://cdn.example.com/stream.m3u8", isHls: true };
    }
  });

  const first = await addon.get("stream", "series", "pnp:1:2");
  assert.equal(first.streams.length, 1);
  assert.equal(first.streams[0].url, "https://cdn.example.com/stream.m3u8");
  assert.match(first.streams[0].title, /MegaNovelas/);
  assert.match(first.streams[0].title, /45:00/);

  const second = await addon.get("stream", "series", "pnp:1:2");
  assert.equal(second.streams.length, 1);
  assert.equal(searchCalls, 1);
  assert.equal(resolveCalls, 1);
});

test("http: serves manifest, catalog, meta, health, and CORS headers", async () => {
  const app = createApp({ baseUrl: "http://127.0.0.1:0" });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    const manifestRes = await fetch(`${base}/manifest.json`);
    assert.equal(manifestRes.status, 200);
    assert.equal(manifestRes.headers.get("access-control-allow-origin"), "*");
    const manifestJson = await manifestRes.json();
    assert.equal(manifestJson.id, "org.stremio.pnp.dailymotion");
    assert.deepEqual(manifestJson.idPrefixes, ["pnp:", "tt6645602:"]);

    const catalogRes = await fetch(`${base}/catalog/series/pnp_catalog.json`);
    assert.equal(catalogRes.status, 200);
    const catalogJson = await catalogRes.json();
    assert.equal(catalogJson.metas.length, 1);
    assert.equal(catalogJson.metas[0].id, SERIES_ID);

    const metaRes = await fetch(`${base}/meta/series/${encodeURIComponent(SERIES_ID)}.json`);
    assert.equal(metaRes.status, 200);
    const metaJson = await metaRes.json();
    assert.equal(metaJson.meta.videos.length, 312);

    const healthRes = await fetch(`${base}/health`);
    assert.equal(healthRes.status, 200);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
