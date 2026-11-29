const { execFile } = require("node:child_process");
const { promisify } = require("node:util");

const execFileAsync = promisify(execFile);

/**
 * Resolves a Dailymotion video ID to a direct playable stream URL (.m3u8 or .mp4) using yt-dlp.
 * @param {string} videoId
 * @param {object} [options]
 * @param {number} [options.timeoutMs]
 * @param {string} [options.ytdlpBin]
 * @param {Function} [options.execFileImpl]
 * @returns {Promise<{ url: string, isHls: boolean }>}
 */
async function resolveDailymotionStream(
  videoId,
  {
    timeoutMs = 30000,
    ytdlpBin = process.env.YTDLP_BIN || "yt-dlp",
    execFileImpl = execFileAsync
  } = {}
) {
  if (typeof videoId !== "string" || !/^[a-zA-Z0-9]+$/.test(videoId)) {
    throw new Error(`Invalid Dailymotion video ID: ${videoId}`);
  }

  const pageUrl = `https://www.dailymotion.com/video/${videoId}`;
  const args = [
    "-g",
    "--no-playlist",
    "--no-warnings",
    "-f",
    "best[ext=mp4]/best",
    pageUrl
  ];

  const { stdout } = await execFileImpl(ytdlpBin, args, {
    timeout: timeoutMs,
    maxBuffer: 1024 * 1024
  });

  const lines = String(stdout || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^https?:\/\//i.test(line));

  if (lines.length === 0) {
    throw new Error(`yt-dlp returned no stream URL for ${videoId}`);
  }

  const streamUrl = lines[0];
  return {
    url: streamUrl,
    isHls: /\.m3u8(\?|$)/i.test(streamUrl)
  };
}

module.exports = { resolveDailymotionStream };
