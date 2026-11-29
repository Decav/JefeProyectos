const DAILYMOTION_API_URL = "https://api.dailymotion.com/videos";

/**
 * Normalizes a string by lowercasing and removing diacritics.
 * @param {string} text
 * @returns {string}
 */
function normalizeText(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Checks whether a Dailymotion video title strictly matches the requested chapter number.
 * Prevents false positives such as chapter 20 or 200 matching chapter 2.
 * @param {string} title
 * @param {number} chapterNumber
 * @returns {boolean}
 */
function isExactChapterMatch(title, chapterNumber) {
  const normalized = normalizeText(title);
  const n = Number.parseInt(chapterNumber, 10);
  if (!Number.isInteger(n) || n < 1) return false;

  const hasSeriesName =
    /perdona\s+nuestros\s+pecados/.test(normalized) || /\bpnp\b/.test(normalized);
  if (!hasSeriesName) return false;

  if (/\b(avance|promo|resumen|adelanto|trailer)\b/.test(normalized)) {
    return false;
  }

  const chapterPattern = new RegExp(
    `\\b(?:capitulo|cap\\.?|episodio|ep\\.?)\\s*0*${n}\\b(?!\\d)`,
    "i"
  );
  return chapterPattern.test(normalized);
}

/**
 * Formats seconds into HH:MM:SS or MM:SS.
 * @param {number} totalSeconds
 * @returns {string}
 */
function formatDuration(totalSeconds) {
  const seconds = Number(totalSeconds);
  if (!Number.isFinite(seconds) || seconds <= 0) return "Duración desconocida";

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  const pad = (v) => String(v).padStart(2, "0");
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${mins}:${pad(secs)}`;
}

/**
 * Searches Dailymotion public API for a specific chapter and returns top matching videos.
 * @param {number} chapterNumber
 * @param {object} [options]
 * @param {number} [options.limit]
 * @param {typeof fetch} [options.fetchImpl]
 * @returns {Promise<Array<{ id: string, title: string, duration: number, channel: string, url: string, views: number }>>}
 */
async function searchChapter(chapterNumber, { limit = 3, fetchImpl = fetch } = {}) {
  const query = `Perdona nuestros pecados capitulo ${chapterNumber}`;
  const url = new URL(DAILYMOTION_API_URL);
  url.searchParams.set("search", query);
  url.searchParams.set("fields", "id,title,duration,owner.screenname,url,views_total");
  url.searchParams.set("limit", "25");

  const response = await fetchImpl(url.toString(), {
    headers: {
      Accept: "application/json",
      "User-Agent": "pnp-stremio-addon/1.0.0"
    },
    signal: AbortSignal.timeout(10000)
  });

  if (!response.ok) {
    throw new Error(`Dailymotion API error: HTTP ${response.status}`);
  }

  const data = await response.json();
  const list = Array.isArray(data?.list) ? data.list : [];

  const filtered = list
    .filter((item) => item && item.id && isExactChapterMatch(item.title, chapterNumber))
    .filter((item) => !item.duration || item.duration >= 180)
    .map((item) => ({
      id: String(item.id),
      title: String(item.title),
      duration: Number(item.duration) || 0,
      channel: item["owner.screenname"] ? String(item["owner.screenname"]) : "Desconocido",
      url: item.url ? String(item.url) : `https://www.dailymotion.com/video/${item.id}`,
      views: Number(item.views_total) || 0
    }));

  // Prefer full-length episodes (>= 20 min) first, then sort by views descending.
  filtered.sort((a, b) => {
    const aFull = a.duration >= 1200 ? 1 : 0;
    const bFull = b.duration >= 1200 ? 1 : 0;
    if (aFull !== bFull) return bFull - aFull;
    return b.views - a.views;
  });

  return filtered.slice(0, limit);
}

module.exports = {
  normalizeText,
  isExactChapterMatch,
  formatDuration,
  searchChapter
};
