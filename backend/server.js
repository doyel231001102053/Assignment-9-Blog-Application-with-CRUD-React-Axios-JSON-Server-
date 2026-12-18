const path = require('path');
const jsonServer = require('json-server');
const cors = require('cors');

const HOST = process.env.HOST || '0.0.0.0';
const PORT = process.env.PORT || 5000;
// Comma-separated list, e.g. https://my-blog.vercel.app,http://localhost:5173
const allowed = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean);

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));

server.use(cors({
  origin: (origin, cb) => cb(null, !origin || allowed.includes('*') || allowed.includes(origin)),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}));
server.use(jsonServer.defaults({ noCors: true }));
server.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
server.use(router);

server.listen(PORT, HOST, () => {
  console.log(`JSON Server on http://${HOST}:${PORT} | CORS: ${allowed.join(', ')}`);
});
