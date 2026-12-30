# Etang Kencliff - Portfolio

React 19 + TypeScript + Vite + Redux Toolkit (RTK Query). Content lives in `server/db.json` and is served by json-server in development.

## Run

```bash
npm install
cp .env.example .env   # fill in the EmailJS values for the contact form
npm run dev            # Vite on :5173, json-server on :4000 (proxied at /api/v1)
```

## Scripts

- `npm run lint` / `npm run typecheck` / `npm test`
- `npm run build` - type-checks, exports `server/db.json` to static `public/api/v1/*.json`, then builds to `dist/`. No server is needed in production.

## Updating content

Edit `server/db.json` (profile, stats, services, experience, education, skillGroups, projects). Responses are validated with zod (`src/services/schemas.ts`).

## CV

The downloadable CV is `public/Etang_Kencliff_CV.pdf`, copied from `ME_P/CV/main_cv`. Replace that file to update it.

## Structure

`src/features/*` (feature modules), `src/components/ui` (shared UI), `src/services` (API client + schemas), `src/app` (store, hooks).
