# Yedidya Reznik Financial Solutions

React + Node.js financial advisory site for Avrechim in Colel, with **HyperFrames Studio** for promo video editing.

## Structure

```
yedidya-financial/
├── client/       Vite + React frontend
├── server/       Express API + production static hosting
└── promo-video/  HyperFrames composition + Studio (port 3002)
```

## Development

```bash
npm install
npm install --prefix client
npm install --prefix server
npm run dev          # site + API
npm run dev:all      # site + API + HyperFrames Studio
npm run studio       # HyperFrames Studio only
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3001 |
| **HyperFrames Studio** | http://localhost:3002 |

## HyperFrames Studio

The `promo-video/` folder contains a 15-second branded intro composition for Yedidya Reznik Financial Solutions.

**Open the studio:**

```bash
npm run studio
```

Then open **http://localhost:3002** — edit `promo-video/index.html` with live preview, timeline, and code editor.

**Render to MP4** (requires [FFmpeg](https://ffmpeg.org/)):

```bash
npm run render:promo
```

Output: `promo-video/output.mp4`

**AI skills** (optional, for Cursor/agent video editing):

```bash
npx skills add heygen-com/hyperframes
```

Docs: https://hyperframes.mintlify.app/quickstart

## Production

```bash
npm run start
```

Builds the React app and serves it from Express on port 3001 (set `PORT` to override).

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/chat` | Virtual advisor `{ message }` |
| POST | `/api/contact` | Contact form — saves inquiry and emails via Resend |

## Contact form email (Resend)

1. Create an account at [resend.com](https://resend.com) and add an API key
2. Copy `server/.env.example` → `server/.env`
3. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL=yedidya779@gmail.com`
4. For production, verify a domain in Resend and set `RESEND_FROM` (e.g. `contact@yourdomain.com`)
5. Restart the server — check `GET /api/health` → `"emailConfigured": true`
