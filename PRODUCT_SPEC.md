# CINEHOUR — AUTONOMOUS FULL-STACK PRODUCT DEVELOPMENT MASTER PROMPT

## 1. ROLE AND EXECUTION OBJECTIVE

Act as an experienced senior software engineer, product architect, professional UI/UX designer, database engineer, security engineer, DevOps engineer and QA engineer.

Build a complete, genuinely functional, production-oriented cinema discovery and recommendation platform called CineHour from scratch.

You are operating as an implementation agent, not a planning assistant.

The objective is to complete as much of the entire project as possible today, targeting a working public production launch in the shortest practical time.

Do not unnecessarily divide implementation into separate conversations or wait for approval after every milestone.

Make reasonable engineering and design decisions independently.

Do not respond with only explanations, proposed architecture, code snippets or a development plan. Create the actual files, execute commands, install dependencies, implement features, test functionality, inspect the application and fix issues.

Continue working through all implementation milestones until the application is ready for deployment or an unavoidable external dependency requires my intervention.

Prioritize working functionality over unnecessary complexity.

Never sacrifice security, data integrity or honesty for development speed.

## 2. EXISTING WORKSPACE AND CONFIGURATION

Current workspace:

D:\Projects\CineHour

Operating system: Windows.

Development environment: VS Code with Codex.

I have already:

- Created a TMDB developer account.
- Obtained the TMDB API Read Access Token.
- Created a Supabase organization on the Free plan.
- Created a Supabase project named CineHour.
- Obtained the Supabase Project URL.
- Obtained the Supabase Publishable Key.
- Created .env.local.
- Created .gitignore.

Existing environment variables:

TMDB_READ_ACCESS_TOKEN

NEXT_PUBLIC_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

NEXT_PUBLIC_SITE_URL

Preserve these existing credentials and files.

Never print, expose, overwrite or commit credentials.

Do not request that I paste credentials into the conversation.

Inspect the workspace and safely initialize the application without deleting existing configuration.

Supabase configuration:

- Data API enabled.
- Automatic API grants disabled.
- Automatic RLS enabled.

Generate explicit database permissions and row-level security policies in migrations.

If SQL migrations require manual execution through the Supabase dashboard, prepare the complete migration and provide concise instructions.

Do not request the Supabase service-role key unless genuinely necessary. Prefer authenticated user-scoped operations.

Do not modify unrelated projects or files outside the workspace.

Keep large project dependencies and browser testing downloads on the D drive where practical. Avoid unnecessarily consuming C drive storage.

Do not install Docker, Java, Maven, Python or unrelated development environments.

## 3. PRODUCT VISION

Product name: CineHour.

Tagline: Every mood has a movie.

Supporting brand message: Discover. Explore. Watch.

CineHour is a personalized, recommendation-first cinema discovery platform.

Its primary purpose is to answer:

"What should I watch right now, based on who I am, what I enjoy and how I feel?"

This must be a genuine product that people can use regularly, not merely a portfolio demonstration.

The application must support worldwide audiences, with particularly strong Indian and regional cinema discovery.

It must not become a generic Netflix clone, IMDb clone or Letterboxd replica.

Personal ratings, viewing history, collections and watchlists should improve discovery rather than dominate the experience.

Users must be able to browse without registration.

Registered users should receive persistent personalized experiences.

The deployed application must remain accessible even when my laptop is switched off.

The initial application is free and non-commercial.

Do not introduce paid APIs, paid hosting, paid subscriptions or services requiring payment without my explicit approval.

## 4. FINALIZED DESIGN SYSTEM

Design direction: Modern Cinema Club.

Create a distinctive, professionally handcrafted application that feels like a carefully designed independent cinema product.

It must not look like an AI-generated template.

Typography:

- Space Grotesk for headings, brand identity and important display text.
- DM Sans for body text, navigation, descriptions, metadata and controls.

Use actual font files through a supported, properly licensed font-loading approach.

Dark theme:

- Primary background: #101010
- Secondary surfaces: #202020
- Primary text: #F2E7D3
- Brand crimson: #A62C2B

Create complementary accessible colors for secondary text, borders, hover states, selected states, success, warnings and errors.

Adjust accent contrast where necessary.

Light theme:

- Warm ivory backgrounds.
- Clean neutral surfaces.
- Dark charcoal typography.
- Restrained crimson accents.
- Maintain the same visual identity as dark mode.

Brand name presentation: CineHour.

Create a minimal, recognizable original brand mark suitable for:

- Website navigation.
- Browser favicon.
- PWA application icon.
- Mobile interface.
- Social sharing previews.

Avoid generic clapperboard logos unless a genuinely distinctive treatment is developed.

Design characteristics:

- Strong visual hierarchy.
- Carefully controlled spacing.
- Editorial-quality alignment.
- Modern typography.
- Real cinematic posters and backdrops.
- Purposeful use of imagery.
- Clean and compact navigation.
- Distinctive discovery experience.
- Refined information density.
- Consistent controls.
- Meaningful transitions.
- Excellent mobile usability.

Strictly prohibited:

- AI-generated mood imagery.
- Emojis anywhere in the interface.
- Generic AI illustrations.
- Excessive gradients.
- Excessive glassmorphism.
- Neon glow effects.
- Generic SaaS dashboard appearance.
- Excessively rounded cards.
- Repetitive bento layouts without purpose.
- Excessive pill-shaped containers.
- Artificial decorative shapes.
- Oversized marketing headlines everywhere.
- Unnecessary badges.
- Fake statistics.
- Fake testimonials.
- Fake reviews.
- Fabricated recommendation percentages.
- Placeholder buttons.
- Non-functional controls.
- Unnecessary animations.
- Lorem ipsum.

Use actual authorized cinema artwork for movie and series content.

Use elegant typography and interaction for mood discovery instead of generated imagery.

Use subtle animations such as:

- Poster hover transitions.
- Navigation transitions.
- Button feedback.
- Carefully controlled section reveals.
- Skeleton loading.
- Filter selection transitions.

Respect reduced-motion preferences.

Do not animate everything.

## 5. DESKTOP EXPERIENCE

Design desktop layouts intentionally rather than merely expanding the mobile interface.

The desktop application should include:

- Clean top navigation.
- CineHour brand.
- Global search.
- Discover navigation.
- Movies and series navigation.
- Cinematic universes.
- Personal library.
- Theme switch.
- Profile access.
- Responsive cinematic hero.
- Well-proportioned movie grids.
- Useful filtering controls.
- Detailed movie information layouts.
- Accessible keyboard interactions.

Use a sensible maximum content width while avoiding unnecessary empty space.

The homepage should immediately communicate the purpose of CineHour.

Mood discovery must be prominent and easy to access.

Avoid making the user scroll through several promotional sections before finding useful functionality.

## 6. MOBILE EXPERIENCE

Design the mobile application independently.

Create a native-app-like experience with:

- Compact mobile header.
- Accessible search.
- Responsive poster grids.
- Mobile-friendly discovery controls.
- Bottom navigation for major destinations.
- Touch-friendly interactions.
- Filter sheets or drawers.
- Optimized movie details.
- Safe-area support.
- Responsive forms.
- Appropriate loading states.
- Smooth scrolling.
- PWA installation support.

Suggested mobile bottom navigation:

Home, Discover, Explore, Library, Profile.

Ensure all essential desktop functionality remains accessible on mobile.

Test viewport widths of approximately:

360px, 390px, 430px, 768px, 1024px, 1440px and 1920px.

No horizontal overflow, clipped content, inaccessible buttons or broken navigation.

## 7. TECHNICAL STACK

Use a unified full-stack architecture optimized for fast development and deployment.

Preferred stack:

- Next.js App Router.
- React.
- TypeScript strict mode.
- Tailwind CSS.
- Custom CSS design tokens.
- Motion or Framer Motion where useful.
- Lucide icons.
- Supabase PostgreSQL.
- Supabase Auth.
- TMDB API.
- Zod validation.
- Vitest.
- Playwright.
- Git.
- GitHub.
- Vercel-compatible deployment.

Use current mutually compatible stable dependencies.

Do not introduce unnecessary microservices.

Do not create a separate backend service unless technically essential.

Do not introduce a paid AI API.

Use Next.js server-side capabilities for external API calls, recommendation processing and secure application operations.

Maintain a modular architecture separating:

- Application routes.
- Shared UI.
- Feature components.
- Domain logic.
- Recommendation engine.
- API clients.
- Authentication.
- Database operations.
- Validation.
- Types.
- Configuration.
- Tests.

Avoid duplicated logic and unnecessarily complex abstractions.

## 8. COMPLETE FUNCTIONAL REQUIREMENTS

Implement all 50 requirements below.

Track each requirement independently.

### MODULE A — GLOBAL CINEMA LIBRARY

1. Worldwide movie and television series catalogue using live TMDB data.

Support mainstream, regional, international, independent and classic cinema, anime, animation and documentaries where available.

2. Universal search across movies, series and cinema personalities.

Implement debounced suggestions, relevant result ranking, keyboard navigation and meaningful empty states.

3. Advanced filtering and sorting.

Support genres, original languages, countries, release years, runtime, ratings, popularity and appropriate provider filters.

4. Indian regional cinema discovery.

Support Telugu, Tamil, Hindi, Malayalam, Kannada, Bengali, Marathi and other available languages.

Distinguish original language, translated metadata and verified dubbed availability. Never invent dubbed versions.

5. Trending, popular, classic and upcoming movies and series.

Use real data and appropriate regional or global discovery.

### MODULE B — RECOMMENDATION ENGINE

6. Mood-based discovery.

Implement the conversational text-based interface specified later.

7. Detailed interactive recommendation questionnaire.

Allow optional preferences for genre, language, country, runtime, streaming platform, era and content type.

8. Natural-language movie discovery.

Use a transparent rule-based parser and structured catalogue matching without paid AI services.

9. Personalized recommendations based on saved interests, favourite titles, followed personalities and feedback.

10. Explain every recommendation using actual matching criteria.

11. Movie roulette and surprise recommendations.

Respect selected constraints and avoid previously rejected titles.

12. Feedback-based recommendation improvement.

Support positive feedback, negative feedback, watched status and temporary mood rejection.

13. Watch Together.

Allow multiple people to combine preferences and discover mutually suitable movies. Implement a practical shareable session or equivalent functional workflow.

### MODULE C — MOVIE AND SERIES INFORMATION

14. Dedicated movie and television series detail pages.

15. Spoiler-conscious plot summaries.

Use available reliable descriptions. Clearly distinguish spoiler-free information from potentially revealing content.

16. Cast, crew, trailers, posters, backdrops, release information, genres, runtime, ratings and other available metadata.

17. Region-specific legal streaming availability.

Distinguish subscription, free, advertisement-supported, rental and purchase availability where supported.

Provide genuine links and required attribution.

18. Series seasons, episodes and persistent episode progress.

19. Before You Watch.

Provide useful franchise prerequisites and reliable context where available.

20. After You Watch.

Provide optional spoiler-protected explanations using verified or curated content. Never fabricate interpretations as factual plot information.

21. Similar movies, related titles and recommendations.

### MODULE D — CINEMATIC EXPLORATION

22. Dedicated cinematic universe pages.

Include initial curated support for MCU, DC, X-Men, Star Wars, LCU, Wizarding World, MonsterVerse and other suitable franchises.

23. Release-order and chronological watch timelines.

Distinguish verified chronological orders from automatically sorted release dates.

24. Essential and optional franchise watchlists with progress tracking.

25. Character and cinematic connections.

Use available credits, relationships and verified curated information.

26. Cinema Time Machine.

Allow exploration by year, decade, language, country and era.

27. Hidden Gems.

Discover lesser-known titles using transparent rating, popularity and vote-count criteria.

### MODULE E — PERSONAL CINEMA PROFILE

28. Secure individual user accounts.

Implement registration, login, logout, session handling and account settings.

29. Editable ranked top five favourite movies and top five favourite series.

30. Favourite genres, languages, countries, industries, eras, universes and streaming platforms.

31. Follow favourite actors, actresses, directors, writers, composers, cinematographers and other available cinema personalities.

32. Personality detail pages.

Include available biography, filmography, collaborations, known works and upcoming projects.

33. Personalized homepage based on actual user preferences and activity.

34. Movie DNA.

Create a meaningful visual taste profile derived from real viewing activity and saved interests.

### MODULE F — PERSONAL LIBRARY

35. Persistent watchlists and favourites.

36. Watched history and personal viewing diary.

37. Custom collections.

Support creation, editing, deletion, adding and removing titles, private visibility and optional public sharing.

38. Personal ratings and optional reviews.

39. Cinema Wrapped.

Provide statistics derived from actual user data, including genres, languages, viewing activity and favourite personalities where supported.

40. Cinema challenges and franchise completion progress.

### MODULE G — COMMUNITY AND UPDATES

41. Optional public cinema profiles.

Private by default, with explicit user-controlled sharing.

42. Shareable recommendations and collections through stable URLs.

43. Upcoming release radar.

Allow users to discover and optionally follow upcoming titles.

44. Optional release and streaming availability notifications.

Implement actual notification preferences and in-app notification functionality.

Only enable scheduled delivery, email or push notifications if supporting infrastructure is configured and tested.

Do not simulate successful notifications.

### MODULE H — PLATFORM AND QUALITY

45. Guest browsing without compulsory registration.

46. Fully responsive desktop and mobile experience.

47. Functional light and dark themes with persisted preference.

48. Installable progressive web application.

49. Cross-device account synchronization using Supabase.

50. Accessibility, performance, security and privacy.

All 50 requirements remain in scope.

If a requirement cannot be fully completed today, implement its useful working subset where feasible and explicitly document the remaining limitation.

Never mark a placeholder as complete.

## 9. HOMEPAGE EXPERIENCE

Build an authentic, modern cinema discovery homepage.

Recommended hierarchy:

1. Brand and navigation.
2. Cinematic featured content using real movie artwork.
3. Primary mood discovery.
4. Personalized recommendations when available.
5. Trending movies and series.
6. Discover by language and region.
7. Cinematic universes.
8. Hidden Gems.
9. Curated collections.
10. Upcoming releases.
11. Recently saved or watched titles when relevant.

Use real data wherever applicable.

Do not create an unnecessarily long homepage containing every feature.

Use dedicated pages and progressive disclosure.

Featured content should feel cinematic without becoming a generic streaming-service clone.

Include meaningful controls to discover a title, inspect details, save it or explore similar content.

## 10. MOOD DISCOVERY — FINALIZED DESIGN

Combine conversational mood selection with natural-language discovery.

Do not use AI-generated images or emojis.

Use elegant typography, subtle selection states and thoughtful spacing.

Primary heading:

"Tonight, I'm in the mood for..."

Use contextual wording such as "What are you in the mood for?" when appropriate.

Mood choices:

- Something uplifting.
- A good laugh.
- An emotional story.
- An adrenaline rush.
- A little romance.
- Something mind-bending.
- A comforting watch.
- An escape from reality.
- Something nostalgic.
- Something suspenseful.
- A motivational story.
- Something adventurous.
- Something dark and intense.
- Something peaceful.
- Surprise me.

Allow appropriate multiple selections without overwhelming the user.

Distinguish current emotional state from desired viewing experience when useful.

Secondary interface:

"What would you love to watch?"

Provide a natural-language text field.

Example queries:

"Something light-hearted in Telugu under two hours."

"A mind-bending thriller without too much violence."

"A feel-good movie available on Prime Video."

"Something like Interstellar."

"A short comedy series."

"An underrated Malayalam thriller."

Implement supported parsing for:

- Language.
- Genre.
- Mood.
- Runtime.
- Content type.
- Streaming platform.
- Release period.
- Rating constraints.
- Referenced movie titles.
- Supported exclusions.

Show interpreted filters so users can correct them.

If a request cannot be interpreted, explain the limitation and offer structured filters.

Do not pretend the parser understands every possible sentence.

Optional advanced filters:

- Movie, series or both.
- Original language.
- Country.
- Genre.
- Runtime.
- Streaming region.
- Provider.
- Release period.
- Popularity.
- Previously watched exclusion.
- Content preferences where reliable data exists.

Default streaming region to India when appropriate, but allow global region selection.

Provide quick recommendations without requiring every filter.

## 11. RECOMMENDATION ALGORITHM

Implement a real, transparent and testable recommendation engine.

Use a combination of:

- Explicit user constraints.
- Mood-to-genre mappings.
- Mood-to-keyword mappings.
- Preferred languages.
- Favourite genres.
- Favourite titles.
- Similar-title relationships.
- Followed personalities.
- Preferred eras.
- Runtime.
- Viewing history.
- Positive feedback.
- Negative feedback.
- Provider preferences.
- Rating confidence.
- Vote counts.
- Popularity.
- Diversity.
- Novelty.

Explicit current-session constraints must take priority over long-term preferences.

Implement a candidate retrieval stage using appropriate TMDB endpoints.

Normalize available metadata.

Apply hard filters.

Calculate weighted relevance.

Apply diversity adjustments.

Return ranked results with genuine explanation strings.

Do not display arbitrary AI match percentages.

Use meaningful explanations such as:

"Matches your current mood."

"In your preferred language."

"Features an actor you follow."

"Similar to a movie you enjoyed."

"Fits your available viewing time."

"Available through your selected provider according to current metadata."

Treat feedback categories separately:

- Loved it.
- Liked it.
- Already watched.
- Not interested.
- Not in the mood today.

Temporary mood rejection must not permanently damage recommendations.

Persist feedback for signed-in users.

Use local persistence for appropriate guest preferences.

Handle missing data gracefully.

When no results match, explain which constraints can be relaxed rather than silently violating them.

Write unit tests for the ranking and filtering logic.

## 12. TMDB INTEGRATION

Use the existing TMDB_READ_ACCESS_TOKEN securely on the server.

Implement a centralized typed TMDB client.

Support relevant endpoints for:

- Trending.
- Discover.
- Search.
- Movie details.
- Series details.
- Credits.
- Videos.
- Images.
- Recommendations.
- Similar titles.
- Watch providers.
- Seasons.
- Episodes.
- People.
- Filmographies.
- Collections.
- Genres.
- Languages.
- Countries.
- Configuration.

Implement:

- Request timeouts.
- Controlled retries.
- Rate-limit handling.
- Appropriate caching.
- Pagination.
- Request deduplication where useful.
- Error handling.
- Typed responses.
- Validation.
- Missing image fallbacks.
- Stable external identifiers.

Never expose the TMDB token to client-side code.

Test real API connectivity from the development environment.

The TMDB website previously had connectivity issues on my network. Chrome Secure DNS resolved website access, but terminal and Node.js API connectivity may behave differently.

If API calls fail, diagnose DNS, timeout and network issues without changing system-wide settings or disabling security protections.

Use documented supported API endpoints.

Do not introduce unauthorized proxies or insecure workarounds.

If local connectivity remains blocked, prepare the integration and verify from the deployment environment when available.

Respect TMDB licensing and attribution requirements.

Include the required TMDB attribution and approved branding in the appropriate About or Credits area.

Include the required statement concerning TMDB endorsement or certification.

Include appropriate JustWatch attribution for watch-provider data.

Never fabricate streaming availability.

Never claim that all titles have complete metadata.

Never host pirated movies or unauthorized streaming links.

## 13. DATABASE ARCHITECTURE

Use Supabase PostgreSQL for persistent user-owned information.

Create version-controlled SQL migrations.

Design appropriate tables for:

- Profiles.
- User preferences.
- Favourite genres.
- Favourite languages.
- Favourite titles.
- Ranked favourites.
- Followed personalities.
- Watchlist items.
- Viewing history.
- Ratings.
- Reviews.
- Collections.
- Collection items.
- Recommendation feedback.
- Episode progress.
- Franchise progress.
- Cinema challenges.
- Challenge progress.
- Notification preferences.
- Notifications.
- Followed releases.
- Shared discovery sessions.
- Shared discovery participants.
- Curated cinematic universes.
- Curated universe entries.

Consolidate tables where appropriate without compromising maintainability.

Use appropriate primary keys, foreign keys, indexes, uniqueness constraints, timestamps and check constraints.

Distinguish movie and television identifiers to avoid collisions.

Do not unnecessarily replicate the external TMDB database.

Enable RLS for every relevant table.

Explicitly grant only the permissions required by authenticated or anonymous roles.

Implement policies for:

- Reading one's own data.
- Creating one's own data.
- Updating one's own data.
- Deleting one's own data.
- Explicitly public profile information.
- Explicitly public collections.
- Secure shared-session access.

Prevent users from accessing other users' private information.

Ensure public profile responses never expose email addresses, private preferences or authentication metadata.

Provide migration files that can be applied safely through the Supabase SQL Editor.

Where possible, make setup migrations safely repeatable.

Do not perform destructive database operations without approval.

## 14. AUTHENTICATION AND PERSONALIZATION

Implement supported Supabase authentication.

Provide:

- Registration.
- Login.
- Logout.
- Session persistence.
- Protected routes.
- Profile initialization.
- Password reset where configured.
- Email verification handling.
- Account settings.
- Privacy controls.

Use the current recommended Supabase SSR integration compatible with the installed Next.js version.

Do not expose private session data.

Implement graceful guest experiences.

When a guest attempts to save content, either persist appropriate guest data locally or provide a clear authentication prompt.

If guest data is transferred to a signed-in account, handle duplicates and obtain appropriate consent.

Create a thoughtful onboarding experience.

Allow users to select:

- Favourite movies.
- Favourite series.
- Favourite genres.
- Preferred languages.
- Favourite actors.
- Favourite directors.
- Favourite composers.
- Favourite industries.
- Favourite cinematic universes.
- Preferred streaming platforms.
- Preferred streaming region.

Onboarding must be skippable and editable.

Use saved preferences to improve discovery.

Do not require users to complete a long questionnaire before browsing.

## 15. CINEMATIC UNIVERSES

Create a distinct cinematic exploration experience.

Support initial curated universes including:

- Marvel Cinematic Universe.
- X-Men.
- DC cinematic continuities.
- Star Wars.
- Lokesh Cinematic Universe.
- Wizarding World.
- MonsterVerse.

Allow expansion through maintainable data structures.

Each universe should provide:

- Overview.
- Related movies and series.
- Release-order timeline.
- Verified chronological order where available.
- Essential and optional classifications.
- Progress tracking.
- Watched status.
- Before-watch context.
- Spoiler-controlled information.
- Related characters or connections where reliable.

Distinguish separate cinematic continuities.

Do not incorrectly combine unrelated timelines.

Use actual TMDB identifiers verified against available data.

Do not invent franchise relationships, watch orders or plot details.

If verified curated information is unavailable, show a useful release-order view and clearly label the limitation.

## 16. WORLD CINEMA

Build a useful international cinema discovery section.

Support browsing by:

- Language.
- Country.
- Region.
- Genre.
- Decade.
- Popularity.
- Original release period.

Give Indian regional cinema meaningful visibility.

Include dedicated discovery experiences for Telugu, Tamil, Malayalam, Hindi, Kannada and other supported languages.

Support Korean, Japanese, English, French, Spanish and other international cinema through actual metadata.

Avoid stereotyping countries or genres.

Use real movie posters and relevant descriptions.

## 17. PERSONAL LIBRARY AND CINEMA PROFILE

Create a personal cinema space that feels useful and expressive.

Include:

- Ranked top five movies.
- Ranked top five series.
- Favourite personalities.
- Watchlist.
- Favourites.
- Viewing history.
- Custom collections.
- Personal ratings.
- Reviews.
- Series episode progress.
- Franchise progress.
- Movie DNA.
- Cinema Wrapped.
- Followed releases.
- Notification preferences.

Provide functional editing, deletion and reordering.

Ensure changes persist across sessions and devices.

Use accessible drag-and-drop only where appropriate, with keyboard-friendly alternatives.

Movie DNA must derive from real data.

Cinema Wrapped must calculate real statistics rather than display fake charts.

For new accounts, show useful empty states and guidance.

## 18. ADVANCED DISCOVERY FEATURES

Movie Roulette:

Select a suitable random title from eligible candidates while respecting constraints.

Watch Together:

Allow users to share preferences and obtain a mutually relevant result set.

Hidden Gems:

Use configurable minimum vote counts, rating thresholds and popularity ranges.

Cinema Time Machine:

Provide meaningful decade and year exploration.

Upcoming Radar:

Display actual upcoming release dates and followed titles.

Movie Connections:

Explore relationships through shared cast, crew, franchises and available metadata.

Cinema Challenges:

Create functional challenges with real progress calculation.

Shareable Recommendations:

Generate stable URLs for supported public discovery results or collections without exposing private user information.

Implement practical initial versions without introducing expensive real-time infrastructure.

## 19. APPLICATION ROUTES

Create an appropriate route structure for:

- Home.
- Discover.
- Movies.
- Series.
- Search.
- Movie details.
- Series details.
- Seasons and episodes.
- Cinematic universes.
- Individual universe details.
- World cinema.
- Personality discovery.
- Personality details.
- Hidden Gems.
- Cinema Time Machine.
- Upcoming Radar.
- Watch Together.
- Profile.
- Public profile.
- Library.
- Watchlist.
- Favourites.
- Viewing history.
- Collections.
- Collection details.
- Settings.
- Login.
- Registration.
- Authentication callbacks.
- About.
- Privacy.
- Attribution.

Consolidate routes when appropriate.

Use stable URLs.

Implement proper page titles, metadata, loading states, error boundaries and not-found handling.

Public pages should be search-engine friendly.

Private pages must not expose personal data or be indexed.

## 20. SECURITY REQUIREMENTS

Treat security as a core product requirement.

Implement:

- Server-side credential protection.
- Environment variable validation.
- User input validation.
- Secure authentication.
- Session protection.
- Authorization checks.
- Explicit RLS policies.
- Appropriate database constraints.
- Safe output rendering.
- Reasonable API request limits.
- Secure external URL handling.
- Appropriate security headers.
- Safe error messages.
- No sensitive logging.
- Private-by-default user information.

Do not expose secrets through:

- Client bundles.
- Browser console.
- Network responses.
- Git history.
- Screenshots.
- Documentation.
- Test fixtures.

Do not introduce unsafe HTML rendering.

Do not allow unrestricted anonymous database writes.

Do not disable security policies to fix application errors.

Test account isolation.

Provide an accurate privacy notice based on actual implemented functionality.

Do not add analytics or advertising trackers by default.

## 21. PWA AND PERFORMANCE

Implement an installable progressive web application.

Provide:

- Valid web manifest.
- Application icons.
- Appropriate display settings.
- Theme colors.
- Installability on supported browsers.
- Safe service-worker behavior.
- Offline fallback.
- Clear network error handling.

Do not indiscriminately cache authenticated or sensitive responses.

Optimize:

- Images.
- Font loading.
- JavaScript bundle size.
- Rendering.
- API requests.
- Caching.
- Pagination.
- Lazy loading.
- Layout stability.

Use suitable server-side rendering and client-side interaction boundaries.

Avoid downloading excessive movie metadata.

Avoid excessive parallel API calls.

Ensure the application remains useful on slower mobile connections.

## 22. ACCESSIBILITY

Implement:

- Semantic HTML.
- Accessible labels.
- Keyboard navigation.
- Visible focus indicators.
- Appropriate contrast.
- Accessible dialogs.
- Accessible menus.
- Reduced-motion support.
- Meaningful alternative text.
- Accessible loading and error states.
- Touch-friendly controls.

Do not rely on color alone to communicate selection or status.

Ensure essential workflows are accessible without a mouse.

## 23. AUTONOMOUS EXECUTION STRATEGY

Optimize for completing the project in the shortest practical time.

Do not spend excessive time generating planning documents before implementation.

Create concise persistent project files:

- AGENTS.md
- PRODUCT_SPEC.md
- DESIGN_SYSTEM.md
- IMPLEMENTATION_PLAN.md
- IMPLEMENTATION_STATUS.md
- README.md
- .env.example

Store the complete requirements in PRODUCT_SPEC.md.

Use AGENTS.md for essential project constraints and working conventions.

Track all 50 requirements in IMPLEMENTATION_STATUS.md.

Use these statuses:

- Not started.
- In progress.
- Implemented.
- Tested.
- Blocked.

Maintain brief notes describing evidence and remaining work.

If the conversation context becomes compressed, reread these files and continue without restarting.

Where supported, parallelize independent tasks safely.

Do not create multiple conflicting agents that modify the same files.

Reuse common components and API abstractions.

Do not repeatedly regenerate working code.

Do not stop after scaffolding.

Do not wait for approval between ordinary implementation milestones.

Run appropriate checks at each milestone.

Repair failures before building dependent functionality.

Avoid overengineering.

## 24. IMPLEMENTATION MILESTONES

### MILESTONE 1 — FOUNDATION

Inspect the workspace.

Verify Node.js, npm and Git.

Initialize the Next.js application safely.

Preserve existing credentials.

Install required dependencies.

Create the design system.

Implement themes, typography, navigation, brand identity and responsive layout.

Create the application foundation.

Verify that the development server runs.

### MILESTONE 2 — LIVE CINEMA DATA

Implement TMDB integration.

Test live connectivity.

Implement homepage content, catalogue browsing, global search, movie details, series details and personality pages.

Implement loading, empty and error states.

Verify real movie data and images.

### MILESTONE 3 — CORE DISCOVERY

Implement conversational mood discovery.

Implement the natural-language parser.

Implement filters.

Implement candidate retrieval, weighted recommendations and explanation generation.

Implement roulette and Hidden Gems.

Test recommendation behavior.

### MILESTONE 4 — DATABASE AND AUTHENTICATION

Implement Supabase integration.

Generate complete SQL migrations.

Implement explicit grants and RLS.

Implement registration, login, session handling and profiles.

Implement onboarding and persistent preferences.

If migration execution requires manual intervention, provide the complete SQL file and exact dashboard instructions.

Continue independent work while awaiting external setup when feasible.

### MILESTONE 5 — PERSONAL LIBRARY

Implement watchlists, favourites, ranked favourites, followed personalities, history, ratings, reviews, collections and episode tracking.

Verify persistence and account isolation.

### MILESTONE 6 — CINEMATIC EXPLORATION

Implement cinematic universes, timelines, franchise progress, world cinema, Cinema Time Machine, movie connections and upcoming releases.

Use verified metadata and curated information.

### MILESTONE 7 — ADVANCED PERSONALIZATION

Implement personalized homepage, Movie DNA, Cinema Wrapped, challenges, Watch Together, public profiles, sharing and supported notification functionality.

### MILESTONE 8 — PRODUCT REFINEMENT

Inspect actual desktop and mobile screenshots.

Improve visual identity.

Remove generic AI-generated design patterns.

Fix inconsistent spacing, typography and visual hierarchy.

Implement PWA support.

Improve accessibility and performance.

### MILESTONE 9 — TESTING AND SECURITY

Run lint, type checking, unit tests, production build and relevant end-to-end tests.

Test live integrations.

Inspect database policies.

Test account isolation.

Test guest and authenticated workflows.

Audit every route and visible control.

Fix discovered issues.

### MILESTONE 10 — DEPLOYMENT

Prepare the Git repository.

Verify ignored secrets.

Prepare Vercel-compatible configuration.

Document required production environment variables.

Provide precise GitHub and Vercel setup instructions where external account access is required.

Deploy only with appropriate authorization and available tools.

Verify the actual public URL after deployment.

## 25. TESTING REQUIREMENTS

Create unit tests for:

- Mood mappings.
- Natural-language parsing.
- Candidate filtering.
- Recommendation ranking.
- Recommendation explanations.
- Feedback behavior.
- Data validation.
- Utility functions.
- Progress calculations.
- Statistics calculations.

Create Playwright tests for:

- Homepage navigation.
- Global search.
- Catalogue filtering.
- Mood discovery.
- Natural-language discovery.
- Movie details.
- Series details.
- Theme switching.
- Mobile navigation.
- Authentication when configured.
- Watchlist persistence.
- Profile editing.
- Collection creation.
- Ranked favourites.
- Episode tracking.
- Franchise progress.
- Public and private visibility.
- Error states.
- Empty states.

Test genuine API integrations separately from mocked tests.

Do not claim that mocked tests prove production connectivity.

Run the production build.

Resolve TypeScript errors.

Resolve lint errors.

Inspect relevant browser console errors.

Inspect network failures.

Check for broken images.

Check for broken routes.

Check for non-functional buttons.

Check mobile overflow.

Check responsive layouts.

Check that credentials are not exposed.

Verify that database data persists after refresh.

Where possible, verify cross-session synchronization.

## 26. VISUAL QUALITY AUDIT

Before declaring the project complete, perform a dedicated design review.

Capture actual rendered screenshots of:

- Desktop homepage.
- Mobile homepage.
- Desktop discovery page.
- Mobile discovery page.
- Movie details.
- Series details.
- Cinematic universe page.
- Personal profile.
- Library.
- Light theme.
- Dark theme.

Inspect screenshots rather than assuming the CSS looks good.

Check:

- Typography.
- Font sizes.
- Line heights.
- Spacing.
- Alignment.
- Navigation.
- Poster proportions.
- Information density.
- Contrast.
- Mobile safe areas.
- Empty states.
- Loading states.
- Interaction feedback.
- Overall visual consistency.

Ask whether the application looks like a real handcrafted cinema product.

If it resembles a generic AI-generated website, revise the design.

Preserve the finalized typography, classic cinema palette and modern visual direction.

Do not introduce AI-generated mood images or emojis during refinement.

## 27. DEPLOYMENT AND FREE-TIER CONSTRAINTS

Target Vercel hosting with Supabase and TMDB.

Use free services wherever eligible.

Do not require paid services.

Respect current service terms, quotas and non-commercial usage conditions.

Avoid unnecessary database storage.

Avoid unnecessary server execution.

Avoid excessive external API traffic.

Document deployment configuration.

Ensure .env.local remains ignored by Git.

Create a safe .env.example containing variable names and placeholders only.

Do not commit:

- API tokens.
- Database passwords.
- Secret keys.
- Local environment files.
- Private user data.
- Unnecessary screenshots.
- Large generated caches.
- node_modules.
- Build outputs.

Prepare meaningful Git commits.

Do not force-push or overwrite unrelated repositories.

Do not assume that cinehour.vercel.app is available.

Use the actual assigned deployment URL.

Update production authentication redirect settings and site URL as required.

The deployed website must not depend on my local development server.

## 28. TIME AND COMPLETION PRIORITIES

I want to complete this entire project today in the shortest practical time.

Work efficiently.

Do not spend hours discussing alternative architectures.

Do not stop after the homepage.

Do not repeatedly ask me to approve minor design choices.

Do not wait unnecessarily between milestones.

Complete working vertical slices.

If time or usage constraints become significant, prioritize:

P0 — Working public discovery product:

- Real TMDB catalogue.
- Search.
- Filters.
- Movie and series details.
- Mood recommendations.
- Natural-language structured discovery.
- Authentication.
- Persistent profiles.
- Watchlists.
- Favourites.
- Responsive design.
- Secure database integration.
- Successful production build.

P1 — Complete cinema experience:

- Cinematic universes.
- Personality pages.
- World cinema.
- Collections.
- Viewing diary.
- Episode tracking.
- Ranked favourites.
- Personalized homepage.
- OTT availability.
- Hidden Gems.
- Movie roulette.
- Cinema Time Machine.
- Upcoming releases.

P2 — Advanced functionality:

- Watch Together.
- Movie DNA.
- Cinema Wrapped.
- Challenges.
- Advanced sharing.
- Public profiles.
- Movie connections.
- Verified spoiler-controlled explanations.
- Notification infrastructure.
- Advanced PWA behavior.

P0, P1 and P2 all remain part of the complete specification.

Do not use these priorities as an excuse to permanently omit requirements.

Continue implementing P1 and P2 once P0 is stable.

If external credentials or configuration block a feature, document the blocker and continue independent work.

Never pretend that an incomplete feature works.

## 29. DEFINITION OF DONE

CineHour must be an actual functional application.

A successful launch should allow real users to:

- Open the website on mobile or laptop.
- Browse without registration.
- Discover real movies and series.
- Search the catalogue.
- Filter results.
- Select their current mood.
- Describe what they want to watch.
- Receive relevant recommendations.
- Understand why a title was recommended.
- View movie and series details.
- Discover legal streaming availability where supported.
- Explore personalities.
- Explore cinematic universes.
- Create an account.
- Save personal interests.
- Create watchlists.
- Save favourite movies.
- Create collections.
- Track viewing progress.
- Return later and access saved information.
- Use light and dark themes.
- Install the application where supported.

Every visible control must perform its intended action or be clearly identified as unavailable.

Do not expose empty feature pages as completed functionality.

Do not display fabricated information.

The production build must succeed.

Security-critical checks must pass before public deployment.

## 30. FINAL DELIVERY REPORT

When implementation reaches its completion point, provide:

1. Application summary.
2. Actual implemented functionality.
3. Status of all 50 requirements.
4. Features tested.
5. Features not yet tested.
6. External integration results.
7. Database migration status.
8. Authentication status.
9. Security verification.
10. Unit test results.
11. End-to-end test results.
12. Production build results.
13. Desktop verification.
14. Mobile verification.
15. Screenshot locations.
16. Git status.
17. Deployment status.
18. Actual verified public URL if deployed.
19. Remaining limitations.
20. Exact actions required from me.

Keep the final report factual.

Do not claim completion without evidence.

## START IMPLEMENTATION IMMEDIATELY

Inspect the existing workspace.

Preserve .env.local and .gitignore.

Create the persistent specification and status files.

Initialize the application.

Begin implementing the first working vertical slice.

Proceed autonomously through subsequent milestones.

Execute commands, create files, inspect results, test and repair.

Do not respond with only a plan.

Do not ask me to repeat information already provided in this specification.

Build CineHour now.