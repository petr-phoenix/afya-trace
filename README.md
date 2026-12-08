# Afya-Trace: Maternal, Newborn & Child Health (MNCH) Tracking System

**Afya-Trace** is a digital public health platform designed to track **childhood immunizations, prenatal/postnatal visits, and medicine adherence** for pregnant women, nursing mothers, and infants across local clinics and dispensaries.

Built in alignment with **UN Sustainable Development Goal 3 (Good Health and Well-being)**, Afya-Trace directly targets:

* **SDG 3.1**: Reduce the global maternal mortality ratio by ensuring timely Antenatal Care (ANC) and Postnatal Care (PNC) follow-ups.

* **SDG 3.2**: End preventable deaths of newborns and children under 5 years of age through automated Kenya Expanded Programme on Immunization (KEPI) vaccination schedules.

* **SDG 3.8**: Achieve universal health coverage, including access to quality essential healthcare services and safe, effective, quality, and affordable essential medicines and vaccines via real-time clinic inventory tracking and inter-facility referrals.

## Key Features

1. **Patient Immunization & Prenatal Timeline Tracker**

   * Health workers register expectant mothers, nursing mothers, and infants under structured `client_category` groups (`Pregnant mothers`, `Nursing mothers`, `Infants`).

   * Upon registration, the backend automatically generates an evidence-based schedule of upcoming ANC/PNC checkups or childhood vaccines (BCG, OPV, Pentavalent, PCV-10, Rotavirus, Measles-Rubella, Vitamin A).

   * Tracks daily/scheduled medicine adherence logs (e.g., Iron/Folate, ARVs, antimalarials) per patient.

2. **Automated SMS & USSD Reminder Engine**

   * Powered by `@nestjs/schedule` cron jobs that run daily to scan for upcoming appointments (within 48 hours) and overdue/missed visits.

   * Triggers simulated SMS alerts mimicking the **Africa's Talking Messaging API**, logs every dispatch for auditability, and marks appointments as `reminderSent = true` or `MISSED`.

   * Includes a USSD callback endpoint (`POST /api/appointments/ussd/callback`) so patients using basic feature phones can query their next appointment date.

3. **Real-Time Clinic Stock & Referral Board**

   * Enables smaller dispensaries and health centers to log and monitor essential medicine and vaccine stock levels (`MedicationStock`) with customizable `lowStockThreshold` alerts.

   * When an essential drug or vaccine is out of stock, clinicians query nearby facilities ranked by geographic distance (Haversine formula on `latitude`/`longitude`) that hold available stock and issue trackable digital referrals.

4. **Community Health Dashboard (Privacy-Preserving)**

   * Aggregates local public health trends—immunization coverage rates, ANC/PNC visit attendance, medicine adherence rates, patient breakdown by category and sub-county, and stock-out summaries—without exposing any Personally Identifiable Information (PII).

## Tech Stack

| Layer | Technology | 
| ----- | ----- | 
| **Backend Framework** | NestJS 10 + Node.js (TypeScript) | 
| **Database & ORM** | PostgreSQL + Prisma ORM (auto-generated TypeScript types) | 
| **Scheduling & Reminders** | `@nestjs/schedule` (Cron Jobs) + Simulated Africa's Talking SMS/USSD Gateway | 
| **Authentication & RBAC** | Passport JWT (`@nestjs/jwt`, `passport-jwt`) + `bcryptjs` | 
| **Validation & API Docs** | `class-validator`, `class-transformer`, NestJS ValidationPipe | 
| **Frontend (`client/`)** | React / Next.js + Tailwind CSS + Recharts (for Community Health Dashboard) | 

## Project Structure

```
afya-trace/
├── README.md
├── api/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   ├── schema.prisma          # Core relational schema (User, Clinic, ClientCategory, Patient, Appointment, MedicationStock, Referral, MedicationAdherence, SmsLog)
│   │   └── seed.ts                # Seeds 3 client categories, clinics, staff users, 12 patients, appointments & stock
│   └── src/
│       ├── main.ts                # App bootstrap, CORS, ValidationPipe, global /api prefix
│       ├── app.module.ts          # Root module wiring ScheduleModule, PrismaModule & feature modules
│       ├── prisma/                # PrismaService (implements OnModuleInit) & global PrismaModule
│       ├── common/                # JwtAuthGuard, RolesGuard, @Roles(), @CurrentUser()
│       ├── auth/                  # Register, Login, JWT strategy, RBAC
│       ├── patients/              # Patient registration, auto-timeline generator, medicine adherence
│       ├── appointments/          # Appointment CRUD, Cron SMS/USSD reminder engine, Africa's Talking simulator
│       ├── inventory/             # Clinic stock levels, low-stock alerts, Haversine nearby stock & referrals
│       └── dashboard/             # Anonymized community health analytics endpoints
└── client/                        # Frontend web application (deployed separately)

```

## Setup Instructions

### Prerequisites

* **Node.js** v20+ and **npm** v10+

* **PostgreSQL** v15+ (local installation, Docker, or hosted Neon/Supabase/Render PostgreSQL)

### 1. Backend (`api/`) Local Setup

```
cd api
npm install

```

Create your local environment file from the template:

```
cp .env.example .env

```

Update `DATABASE_URL` and `JWT_SECRET` in `api/.env`, then run Prisma migrations, generate the typed client, and seed the database:

```
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed

```

Start the NestJS development server:

```
npm run start:dev

```

The API will be available at `http://localhost:3000/api`.

### 2. Frontend (`client/`) Local Setup

```
cd client
npm install
cp .env.example .env.local

```

Set `VITE_API_URL=http://localhost:3000/api` (or `NEXT_PUBLIC_API_URL` if using Next.js), then start the client:

```
npm run dev

```

### Seeded Test Accounts

| Role | Email | Password | 
| ----- | ----- | ----- | 
| `ADMIN` | `admin@afyatrace.org` | `AfyaAdmin123!` | 
| `CLINICIAN` | `clinician@jujahealth.org` | `AfyaClinician123!` | 
| `CHW` | `chw@thikahealth.org` | `AfyaChw123!` | 

## Key API Endpoints

| Module | Method & Route | Description | 
| ----- | ----- | ----- | 
| **Auth** | `POST /api/auth/register` | Register a new staff or patient account | 
| **Auth** | `POST /api/auth/login` | Authenticate and receive a JWT access token | 
| **Patients** | `POST /api/patients` | Register patient and auto-generate ANC/PNC or immunization timeline | 
| **Patients** | `GET /api/patients` | List patients (filterable by `categoryId`, `patientType`, `clinicId`) | 
| **Patients** | `POST /api/patients/:id/adherence` | Log medication adherence dose | 
| **Appointments** | `GET /api/appointments` | List appointments (filterable by `status`, `patientId`, date range) | 
| **Appointments** | `PATCH /api/appointments/:id/status` | Mark appointment `COMPLETED` or `MISSED` | 
| **Appointments** | `POST /api/appointments/reminders/run` | Manually trigger the SMS reminder cron job for testing | 
| **Appointments** | `POST /api/appointments/ussd/callback` | Simulated Africa's Talking USSD session callback | 
| **Inventory** | `POST /api/inventory/stock` | Create or update clinic medication/vaccine stock | 
| **Inventory** | `GET /api/inventory/low-stock` | List all low-stock and out-of-stock items across clinics | 
| **Inventory** | `GET /api/inventory/nearby-stock` | Find nearby clinics with available stock using GPS coordinates | 
| **Inventory** | `POST /api/inventory/referrals` | Refer a patient to a nearby stocked clinic | 
| **Dashboard** | `GET /api/dashboard/summary` | Anonymized vaccination coverage, visit frequency, adherence & stock alerts | 

## Screenshots

Place captured UI screenshots inside `docs/screenshots/` using the filenames below:

* **Patient Immunization & Prenatal Timeline**: `![Patient Timeline](docs/screenshots/patient-timeline.png)`

* **Automated SMS/USSD Reminder Logs**: `![SMS Reminder Logs](docs/screenshots/sms-reminders.png)`

* **Clinic Stock & Referral Board**: `![Clinic Stock Board](docs/screenshots/inventory-referrals.png)`

* **Community Health Dashboard**: `![Community Health Dashboard](docs/screenshots/community-dashboard.png)`

## Deployment Steps & Issues Resolved

### Backend (`api/`) Deployment (Render / Railway + Managed PostgreSQL)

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

### Frontend (`client/`) Deployment (Vercel / Netlify)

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