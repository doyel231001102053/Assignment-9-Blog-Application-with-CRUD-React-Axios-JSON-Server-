# Blog Application (React + Axios + JSON Server)
`frontend/` = Vite React app (Vercel) · `backend/` = JSON Server 0.17.4 + db.json (Render)

## Run locally
    cd backend && npm install && npm start        # http://localhost:5000  (health: /health)
    cd frontend && npm install && npm run dev     # http://localhost:5173  (uses frontend/.env)

## Deploy backend (Render Web Service)
Push repo to GitHub → Render → New Web Service (or Blueprint using render.yaml).
Root Directory `backend` · Build `npm install` · Start `npm start` · Health check path `/health`.
Env var: `CORS_ORIGINS=https://YOUR-APP.vercel.app` (comma-separate extra origins, no trailing slash). Render supplies PORT; the server binds 0.0.0.0.
Verify: open `https://YOUR-API.onrender.com/blogs` and `/health`.

## Deploy frontend (Vercel)
Import repo → Root Directory `frontend` · Framework Vite · Build `npm run build` · Output `dist`.
Env var: `VITE_API_URL=https://YOUR-API.onrender.com` (no trailing slash), then redeploy (Vite bakes it in at build time).
After the first Vercel deploy, set `CORS_ORIGINS` on Render to the real Vercel URL and let Render redeploy.

## Persistence warning
JSON Server writes to db.json on the server disk. On Render's free tier the disk is ephemeral: data resets on redeploy/restart, and free services sleep after inactivity (first request can take ~30-60s). Use a Render persistent disk (paid) or a real database for durable data. Not verified as persistent.

## Deployment checklist
- [ ] `/health` returns `{"status":"ok"}`; `/blogs` returns JSON
- [ ] Vercel site loads with no red config/network error
- [ ] DevTools → Network: requests go to the onrender.com URL, none to localhost
- [ ] Add, edit, delete a blog; each shows a success toast and persists after refresh
- [ ] Search finds by title, author, content; shows "No blogs match" otherwise
- [ ] Content over 1000 words is blocked; counter updates
- [ ] Wrong VITE_API_URL / backend stopped → clear error with Try again (no blank page)
- [ ] Missing VITE_API_URL → "Configuration error" banner
