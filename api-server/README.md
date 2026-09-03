# 3M Car Care API

Serverless enquiry-form endpoint for the marketing site. The frontend is a static Next.js export (hosted on Hostinger); this project holds the tiny Node backend that the forms POST to.

Routes enquiries to two Gmail inboxes based on the selected studio:

| Studio selection (from form)                  | Recipient                          |
| --------------------------------------------- | ---------------------------------- |
| `sarjapur` / `sarjapura`                      | `3mcarcare.sarjapur@gmail.com`     |
| `hsr-layout` / `hsr layout` / `hsr`           | `3mcarcarehsrlayout@gmail.com`     |

Matching is case-insensitive and ignores surrounding whitespace.

## Endpoint

`POST /api/send-enquiry`

**Body (JSON):**

```json
{
  "name":     "Jane Doe",             // required
  "phone":    "+91 98765 43210",       // required
  "email":    "jane@example.com",      // optional (used as reply-to)
  "vehicle":  "Hyundai Creta 2023",    // optional
  "service":  "3M Ceramic Coating",    // required
  "studio":   "Sarjapur",              // required — routes the email
  "date":     "2026-03-14",            // optional
  "message":  "Free text here"          // optional
}
```

**Responses**

- `200 { "ok": true, "to": "…@gmail.com" }` — sent
- `400 { "ok": false, "error": "…" }` — validation error
- `405` — non-POST method
- `500 { "ok": false, "error": "…" }` — mail send failure

CORS is enabled — the `Access-Control-Allow-Origin` header comes from the `ALLOWED_ORIGIN` env var (default `*`).

## Setup

### 1. Generate a Gmail App Password

1. Enable **2-Step Verification** on the Gmail account you want to send *from*.
2. Visit [Google App Passwords](https://myaccount.google.com/apppasswords), create one for "Mail" → "Other" and copy the 16-char password.

The two recipient inboxes (`3mcarcare.sarjapur@gmail.com` and `3mcarcarehsrlayout@gmail.com`) do **not** need App Passwords — they only receive. You only need one sender account.

### 2. Deploy to Vercel

From this folder:

```bash
npm i -g vercel     # if not installed
vercel              # first deploy — link to a NEW project
vercel --prod       # ship to production
```

Or from the Vercel dashboard: **Add New Project** → import the repo → set **Root Directory** to `api-server`.

### 3. Set environment variables in Vercel

Project → Settings → Environment Variables:

| Key                    | Value                                                |
| ---------------------- | ---------------------------------------------------- |
| `GMAIL_USER`           | sender Gmail (e.g. the Sarjapur account)             |
| `GMAIL_APP_PASSWORD`   | 16-char App Password (no spaces)                     |
| `ALLOWED_ORIGIN`       | `https://www.3mcarcarestudio.com` (your live domain) |

Redeploy after adding the variables (Vercel does *not* pick them up on the current deployment automatically).

### 4. Point the frontend at your API

In the main site's `.env.local` (and in the Hostinger build environment):

```
NEXT_PUBLIC_API_URL=https://your-vercel-project.vercel.app
```

The forms will POST to `${NEXT_PUBLIC_API_URL}/api/send-enquiry`. Rebuild the frontend (`npm run build`) so the URL is baked into the static export.

## Local development

```bash
cd api-server
npm install
cp .env.example .env
vercel dev          # serves the function at http://localhost:3000/api/send-enquiry
```

Then in the frontend `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```
