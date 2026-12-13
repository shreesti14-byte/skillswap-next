# SkillSwap (Next.js App Router)

Next.js App Router version of the SkillSwap platform (`c:\Users\hp\Desktop\SKILLSWAPNEXT`).

## Structure
- `src/app/` — Next.js App Router pages, route groups (`(guest)`, `(adaptive)`, `(protected)`, `(admin)`), layouts, and `globals.css`
- `src/views/` — Client page views converted from the React SPA
- `src/components/` — Reusable UI, dashboard, profile, brand, and layout components
- `src/context/` — `AuthContext`, `ThemeContext`, `ToastContext`
- `src/services/` — Axios API client (`/api` proxy rewrite) & service methods
- `public/` — Static avatars, hero/feature images, and `favicon.svg`
- `backend/` — Express/MongoDB backend copy (see `backend/.env.example`)

## Local Development
1. Configure backend environment variables in `backend/.env` (using `backend/.env.example`) and install backend dependencies if running this copy's backend:
   ```bash
   npm install --prefix backend
   npm run dev:backend
   ```
2. Run the Next.js development server (proxies `/api/*` and `/uploads/*` to `http://localhost:5000` by default, or set `BACKEND_URL` in `.env.local`):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   npm start
   ```
