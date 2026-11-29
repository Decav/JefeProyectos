const express = require("express");
const { getRouter } = require("stremio-addon-sdk");
const { createAddonInterface } = require("./src/addon");

const PORT = Number.parseInt(process.env.PORT || "7000", 10);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_URL = (process.env.PUBLIC_URL || `http://127.0.0.1:${PORT}`).replace(/\/+$/, "");

const POSTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1b1016"/>
      <stop offset="55%" stop-color="#3a1622"/>
      <stop offset="100%" stop-color="#0d080b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="900" fill="url(#bg)"/>
  <rect x="28" y="28" width="544" height="844" fill="none" stroke="#c89d54" stroke-width="2" opacity="0.6"/>
  <text x="300" y="340" text-anchor="middle" fill="#e8d3a8" font-family="Georgia, serif" font-size="46" font-weight="bold">PERDONA</text>
  <text x="300" y="405" text-anchor="middle" fill="#e8d3a8" font-family="Georgia, serif" font-size="46" font-weight="bold">NUESTROS</text>
  <text x="300" y="470" text-anchor="middle" fill="#c89d54" font-family="Georgia, serif" font-size="52" font-weight="bold">PECADOS</text>
  <text x="300" y="545" text-anchor="middle" fill="#d8c8b8" font-family="Arial, sans-serif" font-size="20" letter-spacing="4">VILLA RUISEÑOR · 2017-2018</text>
</svg>`;

const BACKGROUND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#140b10"/>
      <stop offset="50%" stop-color="#2f121d"/>
      <stop offset="100%" stop-color="#0a0608"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <text x="640" y="360" text-anchor="middle" fill="#c89d54" font-family="Georgia, serif" font-size="54" opacity="0.35">PERDONA NUESTROS PECADOS</text>
</svg>`;

function createApp({ baseUrl = PUBLIC_URL } = {}) {
  const app = express();

  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }
    return next();
  });

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/assets/poster.svg", (_req, res) => {
    res.type("image/svg+xml").send(POSTER_SVG);
  });

  app.get("/assets/background.svg", (_req, res) => {
    res.type("image/svg+xml").send(BACKGROUND_SVG);
  });

  const addonInterface = createAddonInterface({ baseUrl });
  app.use(getRouter(addonInterface));

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`Stremio addon listening on ${PUBLIC_URL}`);
    console.log(`Manifest URL: ${PUBLIC_URL}/manifest.json`);
  });
}

module.exports = { createApp };
