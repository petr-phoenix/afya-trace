## Deployment Steps & Issues Resolved

### Backend Deployment (Render+ Managed PostgreSQL)

1. **Provision PostgreSQL**: Created a managed PostgreSQL database and copied the pooled connection string into the host's `DATABASE_URL` secret (with `?sslmode=require`).

2. **Configure Environment Variables**: Set `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (pointing to the deployed `client/` domain), `AT_API_KEY`, `AT_USERNAME`, and `PORT` in the hosting dashboard.

3. **Build & Start Commands**:

   * **Build Command**: `npm ci && npx prisma generate && npm run build`

   * **Pre-deploy / Release Command**: `npx prisma migrate deploy`

   * **Start Command**: `npm run start:prod`

4. **Seed Production Categories**: Ran `npx prisma db seed` once against the production database to populate the 3 `client_category` rows and baseline clinic data.

#### Backend Issues Resolved

* **Prisma Engine Binary Mismatch in Linux Containers**: Resolved `PrismaClientInitializationError` on Debian/Alpine cloud runners by ensuring `npx prisma generate` runs inside the container build step rather than committing pre-generated client artifacts.

* **Database Connection Pool Exhaustion**: Switched from creating ad-hoc `PrismaClient` instances to a singleton global `PrismaService` extending `PrismaClient` with `OnModuleInit` (`$connect()`) and `OnModuleDestroy` (`$disconnect()`).

* **CORS Blocked Preflight Requests**: Configured `app.enableCors()` in `src/main.ts` to read comma-separated allowed origins from `CORS_ORIGIN` with `credentials: true` so authenticated requests from the deployed frontend succeed.

* **Timezone Drift on Cron Jobs**: Explicitly configured the `@Cron` timezone to `Africa/Nairobi` (`UTC+3`) in `SmsReminderCron` so morning SMS reminders dispatch at 08:00 local East Africa Time instead of UTC.

### Frontend (`client/`) Deployment (Render)

1. **Connect Repository & Set Root Directory**: Configured the project root directory to `client/`.

2. **Set Environment Variables**: Added `VITE_API_URL` (or `NEXT_PUBLIC_API_URL`) pointing to `https://<your-api-domain>/api`.

3. **Build & Output Settings**:

   * **Build Command**: `npm run build`

   * **Output Directory**: `dist` (Vite) or `.next` (Next.js)

4. **Verify End-to-End Flow**: Tested staff login, patient registration with automatic vaccine schedule generation, stock-out referral lookup, and anonymized dashboard charts against the live API.

#### Frontend Issues Resolved

* **404 Errors on Page Refresh (SPA Routing)**: Added a catch-all rewrite rule (`vercel.json` / `_redirects` mapping `/*` to `/index.html`) so deep links like `/patients/:id` and `/dashboard` reload cleanly without 404 errors.

* **Mixed-Content API Failures**: Updated all API base URLs from `http://` to `https://` via environment variables to prevent browser mixed-content blocks on HTTPS deployments.

* **Stale Auth Tokens After Redeploy**: Added an Axios/Fetch response interceptor to clear expired JWTs on `401 Unauthorized` responses and redirect users cleanly to `/login`.