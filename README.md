# Aniket Kumar’s portfolio

React 18 and Vite serve the portfolio. Express serves the compiled site and a JSON API backed by MongoDB through Mongoose. Nodemailer can notify the owner after a message is saved. There is no public registration, cookie session or upload endpoint.

## Local development

Use Node.js 22.20 or newer in the Node 22 line and npm. From the repository root run `npm run install:all`. Copy `server/.env.example` to `server/.env` without overwriting existing credentials. Set `MONGO_URI` to a dedicated development database. Start `npm run dev:server` and `npm run dev:client` in separate terminals. Visit http://localhost:5173. Vite proxies API calls to port 5000.

The six curated projects are bundled with the client. An available database can supply additional GitHub projects. The optional `npm --prefix server run seed` replaces **all** project and skill documents. Only run it against a disposable database.

## Production

### Vercel

Set the project root to `client`, select Vite, build with `npm run build` and serve `dist`. Vercel deploys the Node functions under `client/api`. Both the functions and the local Express server use `client/backend`. The browser calls /api on its own domain. Remove the obsolete VITE_API_URL setting.

In Vercel Project Settings, add the server variables in `client/.env.example` to Production and redeploy. Use a hosted MongoDB URI accessible to the functions. Never prefix credentials with VITE_. Local server/.env stays on your computer. Only provide preview deployments with separate non-production secrets if needed.

Verify /api/health returns JSON. Without MongoDB the site uses the bundled projects and contact returns 503. Validate the database with /api/skills. Email requires the SMTP settings below.

For standalone hosting use `npm run build` then `npm start` from the repository root. Set CLIENT_URL to the exact trusted frontend origins separated by commas.

## Contact and privacy

- `POST /api/contact` accepts JSON with name (1–100), email (up to 254), subject (1–200), message (20–2,000) and an optional empty website honeypot. Use plain text without angle brackets. A 201 response confirms database storage. SMTP acceptance does not establish delivery.
- Set all of `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` (sender address), `SMTP_PASS` and `OWNER_EMAIL` for owner notification. Port 465 uses implicit TLS. Other ports require STARTTLS. The API does not send automatic replies to unverified visitors.
- `GET /api/contact` requires the server-only `x-admin-key` header matching a long random `ADMIN_API_KEY`. It is disabled without a key. Never place secrets in Vite settings. Restrict database access and retain messages only as long as needed.
- Contact requests are limited to ten per hour per IP. Identical submissions are suppressed for two minutes. These controls are local to each server process and reset on restart. Use shared storage or gateway limits before scaling horizontally.
- Other read endpoints are `/api/projects`, `/api/projects/:id` and `/api/skills`.

## Verification

```sh
npm --prefix server test
npm --prefix client run lint
npm --prefix client run typecheck
npm --prefix client run format
npm run build
npm --prefix client audit
npm --prefix server audit
```

The tests start a loopback server with simulated storage and SMTP. They never load server/.env. Type checking covers client JavaScript and JSX. Historical notes and screenshots under doc describe earlier versions.
