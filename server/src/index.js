import 'dotenv/config';
import express from 'express';
import compression from 'compression';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import app, { connectDb } from './app.js';

const PORT = process.env.PORT || 5050;

// In production on a plain Node host, serve the built React client from the same origin.
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(compression({ filter: (req, res) => /\.(js|css|html|svg|json|glb)$/.test(req.path) || compression.filter(req, res) }));
  app.use(express.static(dist, { maxAge: '7d', index: false }));
  app.get(/^\/(?!api).*/, (_req, res) => {
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(dist, 'index.html'));
  });
}

connectDb().then(() => {
  app.listen(PORT, () => console.log(`[zaytable-api] Listening on http://localhost:${PORT}`));
});
