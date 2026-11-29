const SERIES_ID = "pnp:main";
const IMDB_ID = "tt6645602";

const SEASONS = [
  { season: 1, episodes: 236, startDate: "2017-03-06" },
  { season: 2, episodes: 76, startDate: "2018-04-16" }
];

const SERIES_DESCRIPTION =
  "Ambientada en el pueblo ficticio de Villa Ruiseñor en la década de 1950, sigue los secretos, traiciones y conflictos de la familia Quiroga y el padre Reynaldo.";

/**
 * Adds a number of days to an ISO YYYY-MM-DD date string.
 * @param {string} baseIsoDate
 * @param {number} days
 * @returns {string}
 */
function addDaysIso(baseIsoDate, days) {
  const date = new Date(`${baseIsoDate}T12:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
}

/**
 * Generates all 312 episode entries across seasons 1 and 2.
 * @returns {Array<object>}
 */
function buildVideos() {
  const videos = [];
  let correlative = 1;

  for (const seasonInfo of SEASONS) {
    for (let ep = 1; ep <= seasonInfo.episodes; ep += 1) {
      videos.push({
        id: `pnp:${seasonInfo.season}:${ep}`,
        title: `Capítulo ${correlative}`,
        season: seasonInfo.season,
        episode: ep,
        released: addDaysIso(seasonInfo.startDate, ep - 1)
      });
      correlative += 1;
    }
  }

  return videos;
}

const CACHED_VIDEOS = buildVideos();

/**
 * Parses a Stremio video ID like "pnp:1:2" or "tt6645602:1:2" into season, episode, and correlative chapter number.
 * @param {string} videoId
 * @returns {{ season: number, episode: number, correlative: number } | null}
 */
function parseVideoId(videoId) {
  if (typeof videoId !== "string") return null;
  const match = /^(?:pnp|tt6645602):(\d+):(\d+)$/.exec(videoId.trim());
  if (!match) return null;

  const season = Number.parseInt(match[1], 10);
  const episode = Number.parseInt(match[2], 10);

  let offset = 0;
  for (const seasonInfo of SEASONS) {
    if (seasonInfo.season === season) {
      if (episode < 1 || episode > seasonInfo.episodes) {
        return null;
      }
      return {
        season,
        episode,
        correlative: offset + episode
      };
    }
    offset += seasonInfo.episodes;
  }

  return null;
}

/**
 * Builds the catalog preview object for Perdona Nuestros Pecados.
 * @param {string} baseUrl
 * @returns {object}
 */
function getCatalogMeta(baseUrl = "") {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const poster =
    process.env.PNP_POSTER_URL ||
    (cleanBase ? `${cleanBase}/assets/poster.svg` : undefined);
  const background =
    process.env.PNP_BACKGROUND_URL ||
    (cleanBase ? `${cleanBase}/assets/background.svg` : undefined);

  return {
    id: SERIES_ID,
    type: "series",
    name: "Perdona Nuestros Pecados",
    poster,
    background,
    posterShape: "poster",
    genres: ["Drama", "Suspenso", "Telenovela"],
    releaseInfo: "2017-2018",
    description: SERIES_DESCRIPTION
  };
}

/**
 * Builds the full series metadata object including all structured episodes.
 * @param {string} baseUrl
 * @returns {object}
 */
function getSeriesMeta(baseUrl = "") {
  return {
    ...getCatalogMeta(baseUrl),
    videos: CACHED_VIDEOS
  };
}

module.exports = {
  SERIES_ID,
  IMDB_ID,
  SEASONS,
  buildVideos,
  parseVideoId,
  getCatalogMeta,
  getSeriesMeta
};
