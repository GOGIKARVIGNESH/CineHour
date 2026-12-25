# CineHour 2.0 requirements audit

The original 50 requirements are preserved in [PRODUCT_SPEC.md](PRODUCT_SPEC.md). The overhaul brief is recorded in [PRODUCT_SPEC_2.0.md](PRODUCT_SPEC_2.0.md). The evidence below separates local browser tests, simulated data, and live hosted requests.

## Live and hosted results

- The existing Supabase migration is applied. Email Auth settings and the three public Data API endpoints returned HTTP 200. All six private table endpoints rejected anonymous requests with HTTP 401 and PostgreSQL code `42501`. The probes read no rows and changed no records.
- TMDB DNS returned IPv4 and IPv6 answers. Standard TLS connections using either address family timed out before an HTTP response, as did the authenticated Node requests. All 25 live endpoint probes timed out. The read token was loaded but could not be authenticated by TMDB from this network. The TMDB artwork CDN responded successfully.
- Registration email delivery, hosted owner-to-owner isolation, account writes, and cross-session synchronization need a verified disposable account. Local PostgreSQL tests cover owner isolation. The hosted anonymous probes cover grants and reachability.
- The Vercel preview and hosting-network probes require approval and a connected project. CineHour remains local.

## Feature inventory

| # | Requirement | Status | Evidence and remaining scope |
|---:|---|---|---|
| 1 | Worldwide movie and series library | Blocked | Typed TMDB endpoints and a distinctly labeled editorial catalogue. Global breadth needs a live hosting-network check. |
| 2 | Universal search | Partially verified | Search, artwork suggestions, keyboard navigation, film and series filtering, and one sourced editorial personality are available. Global TMDB search timed out. |
| 3 | Advanced filters and sorting | Partially verified | Responsive filters, active selections, top-rated view, sorting and pagination. Mobile uses a native modal. Live regional and provider filtering still needs verification. |
| 4 | Indian regional cinema | Partially verified | Original-language and country routes include a sourced editorial selection. Live coverage of additional industries and sources of dubbed audio remain open. |
| 5 | Trending, popular, classic and upcoming | Blocked | Catalogue views are wired. Local classics are browsable. Live trending, popular, top-rated and upcoming probes timed out. |
| 6 | Mood discovery | Fully verified | Text controls, selection limit, homepage shortcuts, ranking and local result navigation. Live catalogue availability is tracked under requirement 1. |
| 7 | Recommendation questionnaire | Partially verified | Optional format, genre, country, language, runtime, era, provider and watched filters. Provider coverage needs live data. |
| 8 | Natural-language discovery | Partially verified | Supported phrases produce visible filters. Saved-service intent is parsed, and ending constraints are explicitly unsupported. Live reference and provider matching remain open. |
| 9 | Personalized recommendations | Implemented but untested | Saved interest, favourites, viewing history, credits and subscriptions feed ranking. Requires hosted signed-in browser verification. |
| 10 | Recommendation explanations | Partially verified | Local recommendations explain matching criteria. Tests cover real filter values and synthetic provider response handling. Live provider explanations remain open. |
| 11 | Roulette and surprise discovery | Fully verified | Eligible picks, random redraw and rejection handling exercised locally. |
| 12 | Recommendation feedback | Partially verified | Guest feedback and rejection rules are implemented locally. Signed-in persistence is pending a real account. |
| 13 | Watch Together | Partially verified | Two viewers by default, two optional viewers, explicit filter conflicts and group recommendation links. Sharing passes preferences in the URL. Persistent participant sessions and real-time updates remain open. |
| 14 | Movie and TV detail pages | Partially verified | Cinematic header, viewing actions, title context, restored browse position and editorial film and series data. Live appended metadata remains open. |
| 15 | Spoiler-conscious plot summaries | Partially verified | Original editorial overviews and collapsible curated spoilers. Live titles use TMDB synopses where supplied. |
| 16 | Credits, trailers, artwork and metadata | Partially verified | Verified poster and backdrop downloads, safe trailer links, and structured metadata clients. Live credits, stills and trailers are unverified. |
| 17 | Regional legal streaming availability | Blocked | In-place region changes, supported-region discovery, distinct status states, provider groups, retry, and JustWatch attribution. Browser fixtures exercise recovery and grouped rendering. Movie and TV live provider probes timed out. |
| 18 | Seasons, episodes and watch progress | Partially verified | Guest navigation through a sourced episode guide passed. Signed-in episode progress and the global TV catalogue need hosted checks. |
| 19 | Before You Watch | Partially verified | Sourced notes for selected Dune, Star Wars, Marvel and DC films, plus verified franchise starting points. More titles need editorial coverage. |
| 20 | After You Watch | Partially verified | A limited selection of sourced, collapsed explanations and sequel links. Broader coverage remains editorial work. |
| 21 | Similar and related titles | Blocked | Live similar and recommendation endpoints are integrated. The live requests timed out. |
| 22 | Cinematic universes | Fully verified | Eight artwork-led continuity collections with selected counts. Marvel phases and selected Star Wars series were added. The complete curated Star Wars selection has verified poster art and usable title links during the local API outage. |
| 23 | Release and chronological timelines | Partially verified | Release ordering, essential and optional views, and sourced Star Wars chronology. Other story orders remain unavailable. |
| 24 | Franchise checklists and progress | Partially verified | Progress is derived from the logged-in library. Guest ordering and scope filters are covered. Hosted watched updates need a disposable account. |
| 25 | Characters and cinema connections | Partially verified | Selected sourced story connections and a shared-credit view. Broader credit verification needs live TMDB. |
| 26 | Cinema Time Machine | Partially verified | Decade choices lead to actual filtered results. Global catalogue breadth needs live verification. |
| 27 | Hidden Gems | Partially verified | Adjustable rating, vote and popularity thresholds, with confidence weighting. Live discovery candidates are unavailable locally. |
| 28 | Accounts and authentication | Partially verified | Hosted Auth settings and public schema probes passed. Forms, callback and guest redirects exist. Actual email confirmation, sign-in, logout and reset remain open. |
| 29 | Ranked top-five movies and series | Implemented but untested | Separate poster rankings and keyboard-friendly reorder controls. Hosted writes and reloading require a test account. |
| 30 | Saved interests | Implemented but untested | Preferences and saved providers affect discovery. Verify persistence after sign-in. |
| 31 | Follow personalities | Implemented but untested | Private following controls and account list. Hosted write verification remains open. |
| 32 | Personality and filmography pages | Partially verified | Profile art, editorial biography and selected credits for Denis Villeneuve. Live filmographies, collaborators and upcoming work remain unverified. |
| 33 | Personalized homepage | Implemented but untested | Signed-in picks and library history share the discovery engine. Hosted test account needed. |
| 34 | Movie DNA | Partially verified | Real-data aggregations tested locally. The signed-in charts and completeness remain unverified. |
| 35 | Watchlists and favourites | Partially verified | Guest save, refresh, search, removal and undo. Signed-in watchlists support optimistic changes. Hosted watchlist and favourites persistence need testing. |
| 36 | Watched history and diary | Implemented but untested | Editable dated viewings and watched history. Hosted browser verification remains open. |
| 37 | Custom collections | Partially verified | Create, edit, delete and publish controls. Local PostgreSQL isolates owners, and the hosted public endpoint is reachable. Authenticated browser verification remains open. |
| 38 | Ratings and reviews | Partially verified | Editable private ratings and reviews. Local row isolation passed. Hosted writes remain open. |
| 39 | Cinema Wrapped | Partially verified | Viewing totals use recorded events, with title metadata coverage disclosed. The selected-year lookup can prioritize up to 100 titles. Signed-in charts and older-record coverage remain open. |
| 40 | Challenges and franchise progress | Partially verified | Tested progress calculations use distinct film and series keys and real watched records. Hosted views and writes remain open. |
| 41 | Optional public profiles | Partially verified | Opt-in display name and bio. Local policy and hosted anonymous endpoint verified. Publishing from a signed-in browser remains open. |
| 42 | Shareable recommendations and collections | Partially verified | URL-based discovery and group picks, copy link controls, and public collection routes. Hosted publication needs an authenticated run. |
| 43 | Upcoming release radar | Blocked | Release dates and following depend on live TMDB and hosted account writes. The live probe timed out. |
| 44 | In-app alerts | Implemented but untested | Saved notification preferences and manual refresh. Automated delivery needs separate infrastructure and release verification. |
| 45 | Guest browsing | Fully verified | Public pages, discovery, navigation and on-device watchlist without account creation. |
| 46 | Desktop and mobile layouts | Partially verified | Public browser flows and visual checks cover eight requested widths. Authenticated layouts require hosted account verification. |
| 47 | Persisted light and dark themes | Fully verified | Both themes rendered and theme selection survived reload. |
| 48 | Installable PWA | Partially verified | Manifest, assets and offline fallback are tested in production Chrome. Standalone installation on a physical device remains open. |
| 49 | Cross-device account synchronization | Blocked | A two-browser-context test is available. No disposable verified account was configured. |
| 50 | Accessibility, performance, security and privacy | Partially verified | Keyboard and accessibility checks, responsive review, anonymous grants, local RLS, request bounds and secret audit. Hosted end-to-end security and performance remain to be verified. |

## Local release evidence

- ESLint, TypeScript and the production build passed. Vitest passed 16 tests covering ranking, mocked TMDB contracts and PostgreSQL RLS.
- Playwright against the local production build passed 10 tests. Three signed-in tests were skipped because no verified disposable account was configured. Browser coverage includes guest watchlist undo, themed layouts, keyboard search, mobile filter focus, poster and timeline return links, simulated OTT recovery, and offline fallback.
- Automated WCAG A and AA checks found no violations on the tested guest pages. Homepage overflow was checked at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. The artwork, smaller heading scale and mobile controls were also reviewed in rendered screenshots.
- The 23 captures in `artifacts/screenshots-2.0` showed no horizontal overflow, broken rendered images or browser script errors. The artwork timeline, two themes, mobile filter sheet and streaming states appear in `audit-contact-sheet.png`. Streaming fixtures are labeled in `audit.json`. Profile and library captures show guest state. Signed-in Movie DNA awaits a test account.
- In the local Chrome run, desktop homepage first contentful paint was about 1.26 seconds on the first capture. A subsequent laptop capture recorded about 0.13 seconds in the same browser context. These are local rendering measurements with existing cached assets and an unavailable live catalogue.
- The configured TMDB credential was absent from the compiled client bundles and public files. Git ignores `.env.local`. The hosted migration and its policies are unchanged.

## Launch gates

1. Configure a verified disposable account and provide its credentials through the local test environment. For public email signup and recovery, configure an authorized custom SMTP sender. [Supabase SMTP requirements](https://supabase.com/docs/guides/auth/auth-smtp)
2. Approve and connect the Vercel preview. Verify access settings before sharing the preview URL. Set the preview callback origin and test from the hosting network. [Deployment instructions](README.md#vercel-preview-and-release)
3. Run the hosted account workflows and live provider checks before announcing a release.
