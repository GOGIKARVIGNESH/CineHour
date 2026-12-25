# CineHour implementation status

CineHour runs as a local Next.js application. The migration has been exercised in a local PostgreSQL engine. The configured Supabase Auth settings endpoint responded successfully, while the hosted library endpoint returned HTTP 404. TMDB catalogue probes from this network timed out. TMDB artwork downloads succeeded. The local editorial programme carries a clear label and omits live availability claims.

**Status convention**

**Tested** means the described working path was exercised locally. **Implemented** means code and UI exist with the listed verification outstanding. **In progress** identifies a working subset with scope still open. **Blocked** identifies a required hosted or live dependency.

| # | Requirement | Status | Evidence and remaining scope |
|---:|---|---|---|
| 1 | Worldwide movie and series library | Blocked | Typed live Discover and Trending endpoints and a labeled local programme. Validate the full catalogue from the hosting network. |
| 2 | Universal search | Tested | Guest search, debounced suggestions and keyboard selection passed in the editorial path. Live personality results remain to be verified. |
| 3 | Advanced filters and sorting | Tested | Filter parsing, catalogue form, language filters and runtime constraints exercised. Live provider and country matching remain to be verified. |
| 4 | Indian regional cinema | Implemented | Dedicated language and India catalogue filters, with a small verified Indian film selection. Dub availability requires provider confirmation and is never inferred. |
| 5 | Trending, popular, classic and upcoming | Blocked | Views and date rules are wired to TMDB. Classics have editorial coverage. Live trending, popularity and upcoming datasets remain unverified. |
| 6 | Mood discovery | Tested | All 15 moods and the recommendation flow are implemented. Mood matching was exercised in Chrome. |
| 7 | Recommendation questionnaire | Tested | Genre, language, country, time, platform, era and type are editable. Browser and unit tests cover representative selections. |
| 8 | Natural-language discovery | Tested | Rule-based interpretation, constraints, examples and unsupported-query messaging. Runtime and reference parsing exercised. |
| 9 | Personalized recommendations | Implemented | Uses saved languages, genres, countries, eras, industries, providers, ranked titles, followed people and feedback. Hosted account and live candidate checks pending. |
| 10 | Recommendation explanations | Tested | Uses actual matching fields. Unit tests cover language, runtime and verified provider matching. |
| 11 | Roulette and surprise | Tested | Random draw and redraw from eligible candidates. Chrome exercised guest roulette. |
| 12 | Recommendation feedback | Tested | Permanent and temporary rejection, watched state and positive feedback affect ranking. Guest choices persist in the browser. Hosted persistence remains unverified. |
| 13 | Watch Together | Tested | Shareable, URL-based group preferences for up to four viewers. Conflicting constraints are reported. Participant editing takes place through the shared form. |
| 14 | Movie and TV detail pages | Tested | Verified editorial movie and series pages rendered in Chrome. Live detail payloads remain unverified. |
| 15 | Spoiler-conscious plot summaries | Implemented | Public overviews and collapsed curated spoilers. TMDB overviews are displayed as provided for live titles. |
| 16 | Credits, trailers, artwork and metadata | In progress | Live data adapters, safe trailer links, artwork and release fields. Local artwork and the Dune trailer destination are verified. Live production metadata coverage remains to be checked. |
| 17 | Regional legal streaming | Blocked | Provider classification, regional selector, links and JustWatch attribution. Live availability needs a successful API probe. |
| 18 | Seasons, episodes and watch progress | Tested | Chrome exercised the editorial season and episode routes. PostgreSQL isolation passed. Hosted episode progress remains unverified. |
| 19 | Before You Watch | In progress | Curated franchise introductions and Dune prerequisite note. Other title-specific notes need curation. |
| 20 | After You Watch | In progress | One sourced, spoiler-protected title explanation. Coverage remains limited to that entry. |
| 21 | Similar and related titles | Blocked | TMDB related and similar endpoints and related-title UI. Live result verification pending. |
| 22 | Cinematic universes | Tested | Eight initial continuity pages covering the requested franchises and separate DC continuities. Star Wars browsing was exercised. |
| 23 | Release and chronological timelines | Tested | Release order for the curated selections. Official chronology for the selected Star Wars films. Other chronology requires verification. |
| 24 | Franchise checklists and progress | Implemented | Essential and optional entries with progress tied to library watch state. Guest filtering was exercised. Hosted writes remain to be verified. |
| 25 | Characters and cinema connections | In progress | Selected franchise connections and a shared-credit view for people. Character coverage is curated and limited. |
| 26 | Cinema Time Machine | Implemented | Dedicated decade and year browsing with country and language filters. Live catalogue breadth remains unverified. |
| 27 | Hidden Gems | Implemented | Rating, minimum vote count and maximum popularity constraints with editable defaults. Needs live candidates for end-to-end validation. |
| 28 | Accounts and authentication | Blocked | Registration, login, logout, protected routes, callbacks, password reset and settings. Supabase Auth is reachable. Hosted signup and email delivery remain unverified. |
| 29 | Ranked top-five movies and series | Implemented | Five editable ordered slots per format. Ranked choices persist in Postgres when the migration is applied. Hosted browser test is supplied. |
| 30 | Saved interests | Implemented | Forms and RLS-protected storage for genres, languages, countries, industries, eras, universes and services. Hosted form persistence remains unverified. |
| 31 | Follow personalities | Implemented | Follow controls and private following list. Hosted writes and live detail entry points remain unverified. |
| 32 | Personality and filmography pages | Blocked | Live biography, credits, collaborations and upcoming titles. Verification needs a working TMDB connection. |
| 33 | Personalized homepage | Implemented | Uses the account’s saved interests, related titles and recently saved or watched items. Hosted data path remains unverified. |
| 34 | Movie DNA | Implemented | Data-driven charts with viewing metadata and saved preferences. Calculations are unit-tested. Hosted chart rendering remains unverified. |
| 35 | Watchlists and favourites | Tested | Guest watchlist passed persistence and removal checks in Chrome. Authenticated watchlists, favourites and cross-device sync still need hosted verification. |
| 36 | Watched history and diary | Implemented | Dated viewing entries with editing and deletion, plus watched status. Hosted browser verification remains. |
| 37 | Custom collections | Implemented | Create, edit, delete, add, remove and publish. PostgreSQL tests verify guest visibility and owner-only changes. Hosted UI remains unverified. |
| 38 | Ratings and reviews | Implemented | Private ratings and editable reviews. PostgreSQL isolation tested. Hosted UI remains unverified. |
| 39 | Cinema Wrapped | Implemented | Real yearly viewings, genres, language, months and measured movie runtime. Viewing metadata is sampled from up to 30 titles. Personality counts depend on available credits. |
| 40 | Challenges and franchise progress | Implemented | Computed from watched records. Progress calculation is unit-tested. Hosted account view remains unverified. |
| 41 | Optional public profiles | Implemented | Private by default and opt-in display name and bio. PostgreSQL policy tested. Hosted public page remains unverified. |
| 42 | Shareable recommendations and collections | Implemented | Stable discovery and group URLs plus UUID collection links. Public collection visibility is verified in the local database engine. |
| 43 | Upcoming release radar | Blocked | Date-filtered live view and persistent following. Successful TMDB release data and hosted writes still need verification. |
| 44 | In-app alerts | Implemented | Opt-in release and streaming checks initiated in the inbox. A live data source and hosted account are required to verify new alerts. Scheduled email and push delivery are outside this implementation. |
| 45 | Guest browsing | Tested | Public navigation, search, discovery, non-account details and guest library exercised in Chrome. |
| 46 | Responsive desktop and mobile | Tested | Home verified at 360, 390, 430, 768, 1024, 1440 and 1920 pixels. Mobile discovery and navigation tested. Hosted private views remain to be reviewed. |
| 47 | Persisted light and dark themes | Tested | Theme switching and reload persistence passed in Chrome. |
| 48 | Installable PWA | Tested | Manifest, icons and production service-worker offline fallback passed. Physical device installation remains to be verified. |
| 49 | Cross-device account sync | Blocked | User-owned Supabase reads and writes with RLS. The hosted migration and two signed-in browser sessions are still required. |
| 50 | Accessibility, performance, security and privacy | In progress | Automated accessibility checks passed on representative guest pages. Browser tests also verified security headers, keyboard flow and offline cache behavior. Hosted account and performance audits remain open. |

## Release evidence

- ESLint, TypeScript and the production build passed.
- Vitest passed 15 tests, including recommendation logic, mocked TMDB contracts and local PostgreSQL permissions.
- Playwright passed eight production browser tests. Two hosted account cases were skipped pending the migration and a disposable verified account. The guest audit exercised automated WCAG A and AA rules, theme persistence, guest watchlist, title and episode navigation, group filter conflicts, responsive layouts and offline fallback.
- Eleven production screenshots were captured. The screenshot audit reported zero horizontal overflow, broken images or browser errors on those captures.
- The configured TMDB credential was absent from the public and compiled client assets. Git ignores the original local environment file.
- The source and deployment configuration are local. There is no verified public deployment URL.
- Hosted validation requires applying [the migration](supabase/migrations/202612250001_cinehour.sql) and configuring Auth redirects and email. [Setup instructions](README.md#hosted-database-and-authentication)
- The Chrome visual audit is under `artifacts/screenshots/`. Profile and library screenshots show the guest experience until the hosted account flow can be verified.
- Watch Together uses URL state. Notifications are in-app and user-initiated. Provider information depends on JustWatch coverage by region and title.
