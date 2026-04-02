# Hostflow Dashboard

A centralised operations dashboard for managing short-term rental clients, built with Next.js 14, Tailwind CSS, and Recharts. Data is sourced from Google Sheets.

---

## Tech stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Data**: Google Sheets API v4 (read-only)
- **Auth**: NextAuth.js v5 (Gmail guest login)
- **Hosting**: Vercel

---

## Getting started locally

```bash
cd hostflow-dashboard
npm install
cp .env.example .env.local
# Fill in your env vars (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SHEET_ID` | Yes (for live data) | The Google Sheet ID from the URL |
| `GOOGLE_API_KEY` | Yes (for live data) | Google Cloud API key with Sheets API enabled |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Yes | Password to access `/admin` page |
| `NEXTAUTH_SECRET` | Optional | Random string for NextAuth session signing |
| `NEXTAUTH_URL` | Optional | Your deployment URL |
| `GOOGLE_CLIENT_ID` | Optional | OAuth client ID for Gmail login |
| `GOOGLE_CLIENT_SECRET` | Optional | OAuth client secret for Gmail login |

> If `NEXT_PUBLIC_SHEET_ID` and `GOOGLE_API_KEY` are not set, the app falls back to built-in sample data automatically.

---

## Google Sheets setup

1. Create a Google Sheet with the following columns in row 1:

   ```
   Client | Month | Revenue THB | Expenses THB | Units | Occupancy % | Rating | Goal | Status | Notes | Actions
   ```

2. Data starts from row 2. Month format: `YYYY-MM` (e.g. `2026-04`).

3. Go to [Google Cloud Console](https://console.cloud.google.com/):
   - Create a project
   - Enable the **Google Sheets API**
   - Create an **API Key** under Credentials
   - Copy the Sheet ID from your Google Sheet URL (the long alphanumeric string)

4. Either make the sheet public (Anyone with link can view) or restrict access and use a service account.

5. Set `NEXT_PUBLIC_SHEET_ID` and `GOOGLE_API_KEY` in your `.env.local`.

**Sheet ID location:** `https://docs.google.com/spreadsheets/d/**[SHEET_ID]**/edit`

---

## Clients pre-loaded (sample data)

Andy, Joe, Zareen, Ella, Pati, Bebie, Mohan, Danny, CAD, Yumi, Meeth

---

## Pages

| Route | Description |
|---|---|
| `/` | Main dashboard — metrics, charts, client table |
| `/clients` | Client grid overview |
| `/clients/[slug]` | Individual client deep-dive (shareable) |
| `/listings` | All listings overview |
| `/analytics` | Portfolio analytics |
| `/messages` | Internal messaging |
| `/tickets` | Operations tickets |
| `/admin` | Password-protected full data view |
| `/settings` | Account and system settings |
| `/course` | Hostflow Course tracker |
| `/community` | Community hub |
| `/ads` | Ads pipeline |

---

## Auth model

| Role | Access |
|---|---|
| Master (Josh) | Full access to all pages including `/admin` |
| Guest (Gmail) | Can view client pages via shareable URL (no login required on client pages) |

Client pages (`/clients/[slug]`) are public and shareable — no login required.
The `/admin` page is protected by `NEXT_PUBLIC_ADMIN_PASSWORD`.

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Import into [Vercel](https://vercel.com/new)
3. Set all environment variables in Vercel dashboard → Project → Settings → Environment Variables
4. Deploy — Vercel auto-detects Next.js

```bash
# Or via CLI
npm i -g vercel
vercel
```

---

## Data caching

Google Sheets data is cached for **5 minutes** using Next.js fetch cache (`next: { revalidate: 300 }`). No manual revalidation needed.
