const path = require("node:path");
const { addonBuilder } = require("stremio-addon-sdk");
const { SERIES_ID, parseVideoId, getCatalogMeta, getSeriesMeta } = require("./data/episodes");
const { JsonTtlCache } = require("./services/cache");
const { searchChapter, formatDuration } = require("./services/dailymotion");
const { resolveDailymotionStream } = require("./services/ytdlp");

const SEARCH_CACHE_TTL_MS =
  Number.parseInt(process.env.SEARCH_CACHE_TTL_MS || "", 10) || 12 * 60 * 60 * 1000;
const STREAM_CACHE_TTL_MS =
  Number.parseInt(process.env.STREAM_CACHE_TTL_MS || "", 10) || 2 * 60 * 60 * 1000;

const manifest = {
  id: "org.stremio.pnp.dailymotion",
  version: "1.0.1",
  name: "Perdona Nuestros Pecados (Dailymotion)",
  description:
    "Teleserie chilena Perdona Nuestros Pecados desde Dailymotion con sincronización nativa de progreso en Stremio.",
  resources: ["catalog", "meta", "stream"],
  types: ["series"],
  idPrefixes: ["pnp:", "tt6645602:"],
  catalogs: [
    {
      type: "series",
      id: "pnp_catalog",
      name: "Perdona Nuestros Pecados",
      extra: [{ name: "search", isRequired: false }]
    }
  ]
};

/**
 * Creates the configured Stremio addon interface.
 * @param {object} [options]
 * @param {string} [options.baseUrl]
 * @param {JsonTtlCache} [options.searchCache]
 * @param {JsonTtlCache} [options.streamCache]
 * @param {Function} [options.searchFn]
 * @param {Function} [options.resolveFn]
 */
function createAddonInterface({
  baseUrl = "",
  searchCache = new JsonTtlCache({
    filePath: path.join(__dirname, "..", "data", "search-cache.json"),
    defaultTtlMs: SEARCH_CACHE_TTL_MS
  }),
  streamCache = new JsonTtlCache({
    filePath: path.join(__dirname, "..", "data", "stream-cache.json"),
    defaultTtlMs: STREAM_CACHE_TTL_MS
  }),
  searchFn = searchChapter,
  resolveFn = resolveDailymotionStream
} = {}) {
  const builder = new addonBuilder(manifest);

  builder.defineCatalogHandler(async ({ type, id, extra }) => {
    if (type !== "series" || id !== "pnp_catalog") {
      return { metas: [] };
    }

    const query = (extra?.search || "").trim().toLowerCase();
    if (
      query &&
      !"perdona nuestros pecados".includes(query) &&
      !"pnp".includes(query)
    ) {
      return { metas: [] };
    }

    return { metas: [getCatalogMeta(baseUrl)] };
  });

  builder.defineMetaHandler(async ({ type, id }) => {
    if (type !== "series" || id !== SERIES_ID) {
      return { meta: null };
    }
    return { meta: getSeriesMeta(baseUrl) };
  });

  builder.defineStreamHandler(async ({ type, id }) => {
    if (type !== "series") {
      return { streams: [] };
    }

    const parsed = parseVideoId(id);
    if (!parsed) {
      return { streams: [] };
    }

    const searchKey = `chapter:${parsed.correlative}`;
    let candidates = searchCache.get(searchKey);

    if (!candidates) {
      try {
        candidates = await searchFn(parsed.correlative, { limit: 3 });
        if (Array.isArray(candidates) && candidates.length > 0) {
          searchCache.set(searchKey, candidates, SEARCH_CACHE_TTL_MS);
        }
      } catch (err) {
        console.error(`[search] Chapter ${parsed.correlative} failed:`, err.message);
        return { streams: [] };
      }
    }

    if (!Array.isArray(candidates) || candidates.length === 0) {
      return { streams: [] };
    }

    const streams = [];
    for (const video of candidates) {
      try {
        const streamKey = `stream:${video.id}`;
        let resolved = streamCache.get(streamKey);

        if (!resolved) {
          resolved = await resolveFn(video.id);
          streamCache.set(streamKey, resolved, STREAM_CACHE_TTL_MS);
        }

        if (resolved?.url) {
          streams.push({
            name: `Dailymotion\n${resolved.isHls ? "HLS" : "MP4"}`,
            title: `${video.title}\nCanal: ${video.channel} | Duración: ${formatDuration(video.duration)}`,
            url: resolved.url
          });
        }
      } catch (err) {
        console.error(
          `[yt-dlp] Failed for ${video.id}:`,
          err?.stderr || err?.message || err
        );
      }
    }

    return { streams };
  });

  return builder.getInterface();
}

module.exports = {
  manifest,
  createAddonInterface
};
