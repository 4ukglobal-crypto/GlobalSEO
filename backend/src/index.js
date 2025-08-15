import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import session from 'cookie-session';
import { v4 as uuidv4 } from 'uuid';
import { Database } from './lib/db.js';
import { shopifyAuthRouter } from './routes/auth.js';
import { seoRouter } from './routes/seo.js';
import { billingRouter } from './routes/billing.js';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(session({
  name: 'globalseo.sess',
  secret: process.env.SESSION_SECRET || 'dev_secret',
  sameSite: 'lax'
}));

// Init DB
await Database.init(process.env.DATABASE_URL || 'sqlite:./dev.sqlite');

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/auth', shopifyAuthRouter);
app.use('/api/seo', seoRouter);
app.use('/api/billing', billingRouter);

// Minimal embedded app host (serves frontend build in prod)
app.use(express.static('../frontend/dist'));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`GlobalSEO backend on ${port}`));
