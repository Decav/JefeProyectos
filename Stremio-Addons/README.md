# Perdona Nuestros Pecados (Dailymotion) - Stremio Addon

Addon para Stremio desarrollado en Node.js con `stremio-addon-sdk` que expone el catálogo, metadatos estructurados por temporada/episodio (312 capítulos en 2 temporadas) y streams resueltos desde Dailymotion mediante `yt-dlp`, permitiendo usar el seguimiento nativo de progreso y "Continuar viendo" de Stremio.

## Requisitos locales

- Node.js >= 18
- `yt-dlp` disponible en el `PATH` (o configurado mediante `YTDLP_BIN`)

## Ejecución local

```bash
npm install
npm start
```

El servidor quedará escuchando en `http://127.0.0.1:7000`.

- Manifest: `http://127.0.0.1:7000/manifest.json`
- Healthcheck: `http://127.0.0.1:7000/health`

### Instalación en Stremio

1. Abre Stremio y ve a **Complementos** (ícono de rompecabezas).
2. En el campo de búsqueda/URL de complementos pega:
   `http://127.0.0.1:7000/manifest.json` (o tu URL HTTPS pública si está desplegado).
3. Pulsa **Instalar**.

## Variables de entorno opcionales

| Variable | Descripción | Valor por defecto |
| :--- | :--- | :--- |
| `PORT` | Puerto HTTP del servidor | `7000` |
| `HOST` | Interfaz de escucha | `0.0.0.0` |
| `PUBLIC_URL` | URL pública base (para póster/fondo) | `http://127.0.0.1:<PORT>` |
| `YTDLP_BIN` | Ruta al ejecutable `yt-dlp` | `yt-dlp` |
| `SEARCH_CACHE_TTL_MS` | TTL de caché de búsquedas (ms) | `43200000` (12 h) |
| `STREAM_CACHE_TTL_MS` | TTL de caché de URLs `.m3u8`/`.mp4` (ms) | `7200000` (2 h) |
| `PNP_POSTER_URL` | URL personalizada para el póster | `/assets/poster.svg` |
| `PNP_BACKGROUND_URL` | URL personalizada para el fondo | `/assets/background.svg` |

## Despliegue con Docker (Railway, Render, Fly.io)

El `Dockerfile` incluido instala Node.js 22, Python 3, `ffmpeg` y `yt-dlp`:

```bash
docker build -t pnp-stremio-addon .
docker run -p 7000:7000 -e PUBLIC_URL=https://tu-dominio.example.com pnp-stremio-addon
```

Una vez desplegado, instala en Stremio la URL HTTPS:
`https://tu-dominio.example.com/manifest.json`

## Pruebas

```bash
npm test
```
