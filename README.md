# GlobalSEO — Shopify App (Public-first with Private Install)

**App name:** GlobalSEO  
**Billing:** $19.99/month (default 7-day trial) with optional global free window and promo codes.  
**Support:** sales@softwarekeep.us  
**Test store:** byv4vq-rn.myshopify.com

## What this is
A production-ready starter for a public Shopify SEO app (StoreSEO-like): meta/alt editors, audits, JSON-LD, SERP preview, CSV import/export, scheduler, logs, optional AI suggestions (no key required; can be added later).

> This is a template you can deploy and iterate. It includes working OAuth, embedded app UI, basic billing stubs, and safe DB scaffolding.

## Quick start (local dev)
1. **Backend**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```
   Use a secure tunnel (e.g., ngrok) and set `HOST` to the https URL.

2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Install on your store**
   - Create an app in Shopify Partners (or Development store app if private).
   - Set App URL to `HOST` and Redirect URL to `HOST/auth/callback`.
   - Visit `/auth?shop=<your-shop>.myshopify.com` to install.

## Deploy
- **Backend**: Render/Railway/Heroku (Node 18+). Set env vars from `.env.example`.
- **Frontend**: Vercel/Netlify (React + Vite). Set `VITE_BACKEND_URL` to the backend public URL.
- **Worker**: Render Cron or any scheduler to run `node worker/index.js` every 15 minutes.

## Scopes
`read_products,write_products,read_themes,write_themes,read_content,write_content,read_metafields,write_metafields`

## Billing
Recurring application charge via Shopify Billing API. Price: `$19.99`. Trial: `7` days.
- Admin can enable **Global Free Window** or create **Promo Codes** to bypass billing for selected shops.

## Optional AI
Leave empty to disable. Later add any provider and set env keys.

## Folder structure
- `backend/` — Node/Express OAuth + APIs + billing stubs
- `frontend/` — React (Vite) + Shopify App Bridge + Polaris-like minimal UI without dependencies
- `worker/` — cron tasks (audits, promos)
- `migrations/` — SQLite dev schema (works with Postgres in prod)
- `docs/` — guides
- `assets/` — placeholder logo

## License
MIT
