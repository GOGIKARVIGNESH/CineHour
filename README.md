# CineHour

CineHour is a Next.js cinema discovery app for deciding what to watch. It uses TMDB for the catalogue and JustWatch availability, and Supabase Auth and PostgreSQL for accounts and personal libraries.

## Local development

Use Node.js 22 or 24. Keep the existing `.env.local` in the project root. The names and expected format are in [.env.example](.env.example).

```powershell
npm.cmd ci --cache .npm-cache
npm.cmd run dev
```

Open [CineHour at localhost](http://localhost:3000). Guest browsing works without a Supabase account. If TMDB is unavailable, the app shows a labeled editorial selection and makes unavailable live data explicit.

## Hosted database and authentication

1. The configured CineHour project already has the [initial migration](supabase/migrations/202612250001_cinehour.sql). The hosted public endpoints returned HTTP 200, while anonymous access to each private endpoint returned HTTP 401 with PostgreSQL permission code `42501`. Apply the migration only for a new database.
2. Under **Authentication → URL Configuration**, keep `http://localhost:3000` as the Site URL for local development. The configured local wildcard covers the callback. Use the same hostname when opening the local site. [Supabase redirect configuration](https://supabase.com/docs/guides/auth/redirect-urls)
3. Before allowing public signups, configure a custom SMTP sender under **Authentication** using a service and sender address you already control. Supabase’s built-in sender is restricted to project team addresses. Test confirmation and password reset with a disposable account. [Supabase SMTP requirements](https://supabase.com/docs/guides/auth/auth-smtp)
4. Run `npm.cmd run test:live` to check the hosted Auth settings, anonymous grants and TMDB endpoints separately. Use a verified disposable test account and the Playwright account suite to verify authenticated persistence.

The app supports Supabase PKCE links through `/auth/callback`. The callback also supports a token hash if you customize Supabase’s email templates. Guest watchlists remain local. Release alerts check current data when the user opens their inbox and selects **Check for updates**.

## Verification

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
npm.cmd run test:live
node --env-file=.env.local scripts/check-client-secret.mjs
```

- Vitest exercises the recommendation engine, mocked TMDB response contracts and the migration in a local PostgreSQL engine. The database tests verify anonymous restrictions, publishing and owner isolation.
- Playwright uses installed Chrome on Windows when available. Otherwise, install Chromium with `$env:PLAYWRIGHT_BROWSERS_PATH = "$PWD/.playwright"` and `npx.cmd playwright install chromium`. Use the same environment variable to run tests.
- To run the production PWA test, start the built project with `npm.cmd run start -- --port 3001`. Set `E2E_BASE_URL=http://localhost:3001` and `E2E_PRODUCTION=1` in the test shell.
- The authenticated Playwright cases require `E2E_ACCOUNT_EMAIL` and `E2E_ACCOUNT_PASSWORD` in the test shell. Use a verified disposable account on a configured Supabase project. The tests make changes to that account. Browser traces and screenshots are disabled for those cases.
- `node scripts/screenshots.mjs` saves the 2.0 visual audit in `artifacts/screenshots-2.0`. Set `E2E_BASE_URL` for the production build. The explicitly labeled provider fixtures exercise rendering and error handling independently from live provider data.

## Vercel preview and release

1. Create an empty repository in your personal GitHub account. Link the local Git repository using the remote URL GitHub assigns, then push the `main` branch.
2. Import that repository in Vercel using the **Next.js** framework preset and the Hobby plan if your use qualifies. Vercel hosts the app independently of the development computer. [Hobby plan](https://vercel.com/docs/plans/hobby)
3. In Vercel’s **Settings → Environment Variables**, add the four values listed in [.env.example](.env.example). Enter the TMDB read access token as a server-side variable. Use the assigned HTTPS domain for `NEXT_PUBLIC_SITE_URL` and redeploy after any variable changes. [Vercel environment settings](https://vercel.com/docs/environment-variables/managing-environment-variables)
4. In Supabase, change the Site URL to that HTTPS domain and allow its `/auth/callback` path. Keep local callbacks only while local testing is needed.
5. Obtain approval before creating the initial hosted preview. Confirm preview access settings before sharing any URL. Then verify live TMDB search, details and OTT data from the hosting network. Run signup, password reset, two-account isolation, persistence, and PWA checks before a public release.

See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for the requirements audit and [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) for the design conventions.
