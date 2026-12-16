import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import enquiryRoutes from './routes/enquiries.js';
import menuRoutes, { seedMenus } from './routes/menus.js';

// Connects once per process (or per serverless instance). Without MONGODB_URI,
// the API serves the built-in demo menus and keeps enquiries in memory.
let dbPromise = null;
export function connectDb() {
  if (!process.env.MONGODB_URI) return Promise.resolve(false);
  if (!dbPromise) {
    dbPromise = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 })
      .then(async () => {
        console.log('[zaytable-api] Connected to MongoDB');
        await seedMenus();
        return true;
      })
      .catch((err) => {
        console.warn('[zaytable-api] MongoDB unavailable, using built-in data:', err.message);
        return false;
      });
  }
  return dbPromise;
}

const app = express();
const origins = [process.env.CLIENT_ORIGIN, 'http://localhost:5173', 'http://127.0.0.1:5173'].filter(Boolean);

app.use(cors({ origin: origins, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '100kb' }));
app.use('/api', async (_req, _res, next) => {
  await connectDb();
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'zaytable-api',
    database: mongoose.connection.readyState === 1 ? 'mongodb' : 'memory-fallback',
  });
});

app.use('/api/enquiries', enquiryRoutes);
app.use('/api', menuRoutes);

export default app;
