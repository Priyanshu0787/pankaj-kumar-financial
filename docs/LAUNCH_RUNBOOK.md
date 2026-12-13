# Production Launch & Operations Runbook

**Project:** Pankaj Kumar Financial Services (Bokaro Steel City, Jharkhand, India)

## 1. Local `.env` Setup (Never Commit `.env`)
Copy `.env.example` to `.env` in the workspace root (`C:\dev\pankaj-kumar-financial\.env`) and populate only what you are activating:

- **Database (Required for live data & CMS):** `MONGODB_URI`, `MONGODB_DB_NAME=pankaj_kumar_financial`
- **Single-Owner Admin Auth (Required for `/admin`):** `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` (SHA-256 hex), `SESSION_SECRET`
- **Notifications (Optional for live Email/SMS):** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFY_ADMIN_EMAIL=pankajlicbokaro@gmail.com`, `NOTIFY_ADMIN_PHONE=9931178910`, `SMS_PROVIDER_API_KEY`, `SMS_SENDER_ID`
- **Redacted Trophy Gallery Cloud Media (Optional):** `MEDIA_PROVIDER=cloudinary`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

## 2. Pre-Launch Verification Checklist
1. Run `.\scripts\verify.ps1` from the workspace root to verify API tests and the `apps/web` production bundle.
2. Confirm unverified trophy/certificate claims and credentials are either verified or marked `unverified_draft` / `isPublished: false` until confirmed.
3. Update `apps/web/public/robots.txt` and `apps/web/public/sitemap.xml` with your final production domain URLs.
4. Ensure HTTPS is enforced on the hosting reverse proxy/ingress and cookies use `Secure` in production.
5. Schedule regular MongoDB Atlas backups and test admin sign-in / sign-out (`POST /api/admin/auth/login`, `GET /api/admin/auth/me`, `POST /api/admin/auth/logout`).

## 3. Data Privacy & Redaction Rule
Never store or upload Aadhaar numbers, PAN numbers, bank account details, OTPs, passwords, or raw customer policy documents in public forms or CMS captions/images.