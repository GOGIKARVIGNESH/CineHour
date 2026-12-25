# CINEHOUR 2.0 — COMPLETE PRODUCT OVERHAUL, FUNCTIONAL COMPLETION AND PRODUCTION QUALITY

## 1. YOUR ROLE AND PRIMARY OBJECTIVE

Act as a senior full-stack software engineer, consumer-product designer, UI/UX specialist, frontend interaction engineer, database engineer and quality assurance engineer.

Continue developing the existing CineHour application.

The initial implementation has established a technical foundation, but the current application is not sufficiently complete, polished or reliable.

I am dissatisfied with its current design, information hierarchy, interactions, transitions, visual identity, empty spaces, incomplete features and unavailable live functionality.

This is not a minor styling update.

This is a comprehensive product-quality overhaul.

Treat CineHour as a serious independent consumer software product intended for everyday public use.

The final application should feel like a professionally developed, established cinema discovery platform that people would genuinely use regularly.

It must not look like:

- An AI-generated website.
- A college project.
- A portfolio demonstration.
- A generic admin dashboard.
- A collection of disconnected components.
- A prototype with decorative but incomplete functionality.
- A basic movie catalogue with additional unfinished pages.

The objective is to create a distinctive, reliable, beautiful, personalized cinema companion.

Product name: CineHour.

Tagline: Every mood has a movie.

The central question CineHour answers is:

"What should I watch right now, based on who I am and how I feel?"

Everything should support this product identity.

## 2. EXISTING PROJECT AND CONTEXT

Continue working within the existing CineHour repository.

Project location:

D:\Projects\CineHour

The existing application uses:

- Next.js App Router.
- TypeScript.
- Existing CSS and styling architecture.
- Supabase PostgreSQL.
- Supabase Authentication.
- TMDB API.
- Rule-based natural-language discovery.
- Weighted recommendation logic.
- Zod validation.
- Vitest.
- Playwright.
- PWA infrastructure.
- Vercel-compatible deployment configuration.

Inspect the actual repository before making assumptions.

Read all relevant existing project documentation, including where present:

- AGENTS.md.
- PRODUCT_SPEC.md.
- DESIGN_SYSTEM.md.
- IMPLEMENTATION_PLAN.md.
- IMPLEMENTATION_STATUS.md.
- README.md.
- Database migrations.
- Existing tests.
- Existing environment configuration.
- Existing screenshots.
- Original product requirements.

All original 50 requirements remain part of the project.

Do not discard existing functionality simply to simplify development.

Preserve working backend logic, existing data, authentication architecture, security policies, recommendation logic and tests.

You have permission to substantially restructure, redesign or replace poorly designed frontend components and layouts.

Do not unnecessarily rebuild the backend from scratch.

## 3. FIRST IMPLEMENTATION REPORT

The first Codex development session reported:

- CineHour running locally at localhost:3000.
- Mood and natural-language discovery implemented.
- Search and filters implemented.
- Movie and series pages implemented.
- Franchise timelines implemented.
- Watch Together implemented.
- Guest watchlists implemented.
- Light and dark themes implemented.
- Offline PWA fallback implemented.
- ESLint passed.
- TypeScript checks passed.
- Production build passed.
- Fifteen unit and database tests passed.
- Eight Playwright tests passed.
- PostgreSQL account isolation and private-by-default sharing tests passed.
- Eleven screenshots showed no horizontal overflow, broken images or browser errors.
- Git working tree was clean at commit fb67a32.
- Existing .env.local was preserved.
- Approximately 102 files were edited during the first implementation.

However:

- Public launch was pending.
- TMDB catalogue requests timed out from the local network.
- Local browsing relied on a limited labeled editorial selection.
- Supabase Auth responded.
- Hosted database migration was pending at that time.
- Two authenticated browser tests were skipped.
- Account persistence and cross-device synchronization remained unverified.
- Live OTT availability was not working.
- Full worldwide catalogue functionality was not verified.

Passing initial automated tests does not mean the product is complete.

Use this report as historical context, not proof that every feature currently works.

Reinspect and retest the actual application.

## 4. UPDATED SUPABASE CONFIGURATION

Since the first implementation, I have manually applied the migration:

supabase/migrations/202612250001_cinehour.sql

The Supabase SQL Editor returned:

Success. No rows returned.

I have also configured:

- Site URL: [http://localhost:3000](http://localhost:3000)
- Redirect URL: [http://localhost:3000/](http://localhost:3000/)\*\*
- Email authentication enabled.
- New user registration enabled.
- Email confirmation enabled.
- Anonymous authentication disabled.

The previous implementation status may therefore be outdated.

Retest the actual hosted database and authentication functionality.

Do not assume the migration is still pending.

Do not recreate or destructively reset the hosted database.

Use the existing environment configuration.

Preserve:

- TMDB_READ_ACCESS_TOKEN
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
- NEXT_PUBLIC_SITE_URL

Never expose secret values in logs, screenshots, Git commits or client bundles.

Never request that I paste credentials into chat.

## 5. MY ACTUAL FEEDBACK FROM USING THE WEBSITE

I have inspected the existing application.

My concerns are:

1. It looks noticeably AI-generated.
2. It feels incomplete.
3. It feels like a normal project demonstration rather than a real consumer application.
4. Many pages contain excessive empty space.
5. Components appear randomly positioned.
6. Information hierarchy is weak.
7. Headings are unnecessarily large.
8. Cards are repetitive and generic.
9. Decorative symbols appear without meaningful purpose.
10. Unwanted emojis appear in mood selections.
11. Some visual elements do not suit the cinema theme.
12. Interactions feel basic or static.
13. Page transitions are not sufficiently polished.
14. Handovers between different pages feel disconnected.
15. The experience lacks continuity.
16. OTT platforms are not displaying.
17. Live provider information is unavailable.
18. Cinematic universe pages look like generic dashboard categories.
19. The application lacks a distinctive premium identity.
20. Several important features remain partial, blocked or unverified.
21. The website does not feel like a primary cinema discovery destination that people would use every day.

These are mandatory issues to address.

Do not interpret this feedback as merely a request to change colors, fonts or spacing.

Improve the complete product experience.

## 6. SPECIFIC SCREENSHOT PROBLEMS

### 6.1 Where to Watch

The existing Where to Watch section contains:

- An oversized heading.
- A streaming region label.
- A large India dropdown.
- A separate Change button.
- Poor alignment between controls.
- Excessive empty space.
- The message "Live provider information is unavailable."
- A lengthy attribution block.
- No visible streaming provider results.
- No obvious retry mechanism.

Redesign and fix this entire experience.

Changing a region should automatically refresh the provider information where appropriate.

Remove unnecessary confirmation steps.

Display actual provider logos, names, availability categories and supported links.

Keep the attribution visible and compliant but visually proportionate.

Implement distinct loading, unavailable-data, empty-result and error states.

Provide a retry action for recoverable failures.

Do not confuse API failure with a movie genuinely having no listed streaming options.

### 6.2 Cinematic Universes

The existing cinematic universe overview contains eight repetitive rectangular boxes.

Each contains the same decorative layer symbol, a title, description and arrow.

The result resembles an admin dashboard or file-management application.

Remove these meaningless repeated symbols.

Replace the generic boxes with cinematic, artwork-led franchise presentations.

Each universe should have a distinct visual identity through relevant authorized movie artwork.

Use meaningful descriptions, title counts and personal progress where available.

Avoid unnecessary arrows and decorative icons.

The page should visually communicate cinema.

## 7. EXECUTION PRIORITIES

Work in the following order while parallelizing independent tasks where supported:

Priority 0:

- Live TMDB connectivity.
- Worldwide catalogue functionality.
- OTT availability.
- Hosted Supabase verification.
- Authentication.
- Data persistence.
- Security.

Priority 1:

- Shared frontend design system.
- Application shell.
- Homepage.
- Discovery experience.
- Movie and series details.
- Cinematic universes.
- Search.
- Navigation.
- Responsive layouts.

Priority 2:

- Complete missing and partially implemented requirements.
- Personal profile.
- Personal library.
- Advanced discovery features.
- Watch Together.
- Movie DNA.
- Cinema Wrapped.
- Personality pages.
- Upcoming Radar.

Priority 3:

- Interaction engineering.
- Animations.
- Page transitions.
- Accessibility.
- Performance.
- Error recovery.
- Complete end-to-end verification.
- Deployment readiness.

Do not stop development merely because one external integration remains blocked.

Continue independent work while documenting unresolved dependencies.

Do not prioritize decorative changes over broken core functionality.

## 8. LIVE TMDB CONNECTIVITY

The existing application cannot reliably retrieve live TMDB catalogue data from the local network.

Investigate the actual cause.

Check:

- Environment variable loading.
- API endpoint correctness.
- Authorization header construction.
- DNS resolution.
- Node.js connectivity.
- Server-side fetch behavior.
- TLS connectivity.
- IPv4 and IPv6 behavior where relevant.
- Network timeouts.
- Request caching.
- Retry behavior.
- Error handling.
- Rate limits.
- Development and production environment differences.

The TMDB website previously had local connectivity issues. Browser access improved after configuring secure DNS, but this does not prove Node.js server connectivity was resolved.

Test actual authenticated API requests using the existing read access token.

Do not expose the token.

Do not disable TLS verification.

Do not introduce unauthorized proxies.

Do not modify system-wide network settings without approval.

Do not introduce paid services.

If local connectivity remains unavailable, prepare an unannounced Vercel preview deployment for testing from the hosting network, subject to my approval and any necessary account actions.

Do not assume deployment will automatically fix the issue.

Verify it.

Test live endpoints for:

- Movie search.
- TV search.
- Personality search.
- Discover movies.
- Discover television.
- Trending.
- Popular.
- Top rated.
- Upcoming.
- Movie details.
- TV details.
- Credits.
- Images.
- Videos and trailers.
- Recommendations.
- Similar titles.
- Watch providers.
- Provider lists.
- Genres.
- Seasons.
- Episodes.
- Personality filmographies.

Implement sensible caching, timeouts and bounded retries.

Prevent unnecessary duplicate requests.

Use server-side requests where appropriate.

Preserve the editorial fallback only as an honestly labeled fallback.

Do not present the limited editorial catalogue as the completed global library.

## 9. WORLDWIDE CATALOGUE

CineHour must support broad worldwide movie and television discovery through legitimate TMDB data.

Include:

- Indian cinema.
- Telugu cinema.
- Tamil cinema.
- Malayalam cinema.
- Kannada cinema.
- Hindi cinema.
- Other Indian regional industries.
- Hollywood.
- Korean cinema.
- Japanese cinema.
- European cinema.
- Other international cinema.
- Anime.
- Documentaries.
- Classics.
- Independent cinema.
- Upcoming releases.
- Popular and lesser-known titles.

Support filters for:

- Movie or series.
- Genre.
- Original language.
- Country.
- Release year.
- Decade.
- Runtime.
- Rating.
- Popularity.
- Streaming region.
- Streaming provider.
- Availability category.
- Watched status where applicable.

Support sensible sorting and pagination.

Do not claim every movie ever made is included.

Do not infer dubbed-language availability from original-language metadata.

Only display dubbed or audio availability when reliable data supports it.

## 10. COMPLETE OTT STREAMING AVAILABILITY

This is a critical product requirement.

The existing implementation currently displays unavailable provider information.

Fix and verify the complete integration.

Use actual TMDB movie and TV watch-provider data.

Support:

- India as the default region.
- User-selectable supported worldwide regions.
- Provider logos.
- Provider names.
- Subscription streaming.
- Free streaming.
- Advertisement-supported streaming.
- Rental.
- Purchase.
- Supported legal viewing links.
- Provider-based catalogue filters.
- Saved streaming subscriptions.
- OTT-aware recommendations.

Support providers such as Netflix, Prime Video, JioHotstar, SonyLIV, ZEE5, Aha and other services when actual regional data includes them.

Do not hardcode unsupported provider availability.

Use required JustWatch attribution.

Respect TMDB and provider licensing requirements.

Do not imply direct title-level streaming links are available when the API only provides an aggregated destination.

Clearly distinguish:

- Providers available.
- No providers listed.
- Provider data unavailable.
- Unsupported region.
- API request failure.
- Loading.
- Stale cached data where applicable.

Use compact, professionally designed provider rows.

Make Where to Watch a prominent section near the main movie information.

Never host unauthorized copyrighted streaming content.

## 11. SUPABASE AND AUTHENTICATION

Retest the hosted Supabase integration after the applied migration.

Verify:

- Database connectivity.
- Required tables.
- Schema compatibility.
- API access.
- RLS policies.
- User isolation.
- Private-by-default data.
- Registration.
- Email confirmation.
- Login.
- Logout.
- Password reset.
- Authentication callbacks.
- Session restoration.
- Profile creation.
- Protected routes.
- Account settings.

Verify authenticated persistence for:

- Watchlists.
- Favourites.
- Watched history.
- Ratings.
- Reviews.
- Collections.
- Saved preferences.
- Top-five movies.
- Top-five series.
- Followed personalities.
- Franchise progress.
- Episode progress.
- Notifications.
- Privacy settings.

Run previously skipped authenticated browser tests when a suitable verified test account is available.

Verify synchronization between two independent browser sessions.

Do not claim cross-device synchronization is verified based only on database unit tests.

Investigate Supabase email delivery limitations.

Provide a secure free-tier-compatible authentication solution where feasible.

Do not silently disable email confirmation or weaken authentication security.

Do not destructively modify existing user data.

## 12. ALL 50 ORIGINAL REQUIREMENTS

Audit every requirement from IMPLEMENTATION_STATUS.md.

The following is the mandatory feature inventory.

1. Worldwide movie and series library.

2. Universal search.

3. Advanced filters and sorting.

4. Indian regional cinema.

5. Trending, popular, classic and upcoming content.

6. Mood discovery.

7. Recommendation questionnaire.

8. Natural-language discovery.

9. Personalized recommendations.

10. Recommendation explanations.

11. Roulette and surprise discovery.

12. Recommendation feedback.

13. Watch Together.

14. Movie and TV detail pages.

15. Spoiler-conscious plot summaries.

16. Credits, trailers, artwork and metadata.

17. Regional legal streaming availability.

18. Seasons, episodes and watch progress.

19. Before You Watch.

20. After You Watch.

21. Similar and related titles.

22. Cinematic universes.

23. Release and chronological timelines.

24. Franchise checklists and progress.

25. Characters and cinema connections.

26. Cinema Time Machine.

27. Hidden Gems.

28. Accounts and authentication.

29. Ranked top-five movies and series.

30. Saved interests.

31. Follow personalities.

32. Personality and filmography pages.

33. Personalized homepage.

34. Movie DNA.

35. Watchlists and favourites.

36. Watched history and diary.

37. Custom collections.

38. Ratings and reviews.

39. Cinema Wrapped.

40. Challenges and franchise progress.

41. Optional public profiles.

42. Shareable recommendations and collections.

43. Upcoming release radar.

44. In-app alerts.

45. Guest browsing.

46. Responsive desktop and mobile.

47. Persisted light and dark themes.

48. Installable PWA.

49. Cross-device account synchronization.

50. Accessibility, performance, security and privacy.

All requirements must be accounted for.

Do not silently remove difficult features.

If a requirement cannot be fully completed using available free infrastructure or reliable data, implement the strongest practical version and document the exact limitation.

## 13. IMPLEMENTATION STATUS — KNOWN BLOCKERS

The first implementation report identified these eight blocked requirements:

1. Worldwide movie and series library.
2. Trending, popular, classic and upcoming.
3. Regional legal streaming.
4. Similar and related titles.
5. Accounts and authentication.
6. Personality and filmography pages.
7. Upcoming release radar.
8. Cross-device account synchronization.

Resolve and verify them wherever possible.

Six depend heavily on live TMDB data.

Two depend on hosted authentication and persistence.

The hosted migration has now been applied.

Retest rather than relying on outdated status information.

## 14. IMPLEMENTATION STATUS — PARTIAL FEATURES

The first implementation identified the following in-progress requirements:

16. Credits, trailers, artwork and metadata.

17. Before You Watch.

18. After You Watch.

19. Characters and cinema connections.

20. Accessibility, performance, security and privacy.

Complete or substantially improve them.

Known limitations include:

- Limited live metadata verification.
- Limited franchise introductions.
- Very limited title-specific prerequisite content.
- Only one curated After You Watch explanation.
- Limited character connections.
- Incomplete hosted accessibility and performance verification.

Do not fabricate content to increase apparent coverage.

Use reliable sources, original summaries and appropriate attribution.

## 15. IMPLEMENTATION STATUS — ADDITIONAL LIMITATIONS

Address the following documented limitations:

- Search was primarily tested using the editorial fallback.
- Live personality search remains unverified.
- Provider and country matching require live testing.
- Personalized recommendations require hosted account testing.
- Hosted recommendation feedback persistence remains unverified.
- Watch Together currently relies on shared URL preferences.
- Episode progress requires hosted verification.
- Cinematic universe coverage is limited.
- Verified chronological ordering is incomplete.
- Personality filmographies require live connectivity.
- Movie DNA requires hosted account verification.
- Cinema Wrapped samples metadata from up to 30 titles.
- Hosted collection editing and sharing require verification.
- Hosted ratings and reviews require verification.
- Hosted public profiles require verification.
- Notifications currently rely on user-initiated checks.
- Physical device PWA installation remains unverified.
- Hosted private pages need responsive visual testing.

Review the actual current status before changing implementations.

Preserve features that already work.

## 16. RECOMMENDATION ENGINE

Recommendations are the central identity of CineHour.

Do not allow the application to become primarily a trending-movie catalogue.

Improve the recommendation system using:

- Current mood.
- Desired emotional experience.
- Genre preferences.
- Preferred languages.
- Preferred countries.
- Available time.
- Movie or series preference.
- Preferred eras.
- Favourite actors.
- Favourite directors.
- Favourite composers where supported.
- Favourite cinematic universes.
- Streaming subscriptions.
- Viewing history.
- Ranked favourite titles.
- Positive feedback.
- Permanent negative feedback.
- Temporary mood rejection.
- Previously watched status.

Clearly distinguish:

- I dislike this.
- I have already watched this.
- Not in the mood today.
- Show me more like this.

Temporary rejection must not permanently damage the user's taste profile.

Generate meaningful recommendation explanations using actual matching information.

Do not display fabricated AI match percentages.

Use weighted recommendation logic and rule-based natural-language interpretation.

Do not require paid AI APIs.

Support practical natural-language requests such as:

- Something light-hearted in Telugu under two hours.
- A nostalgic adventure movie for tonight.
- A thriller available on my streaming services.
- Something similar to Interstellar.
- A short comedy series.
- An emotional movie with a satisfying ending.

Clearly explain unsupported or ambiguous constraints.

Allow users to refine interpreted preferences.

Maintain recommendation diversity.

Avoid repeatedly recommending the same small set of popular movies.

## 17. CINEMATIC UNIVERSES AND FRANCHISES

Expand and improve cinematic universe coverage.

Include appropriate verified content for:

- Marvel Cinematic Universe.
- DC Extended Universe.
- DC Universe.
- X-Men.
- Star Wars.
- Lokesh Cinematic Universe.
- Wizarding World.
- MonsterVerse.
- Other relevant cinematic franchises.

Distinguish separate continuities.

Include relevant films and connected series.

Support:

- Release order.
- Verified chronological order.
- Essential viewing.
- Optional viewing.
- Phases.
- Sagas.
- Franchise introductions.
- Personal watch progress.
- Watched checklists.
- Starting-point recommendations.
- Relevant character connections.
- Spoiler-conscious viewing context.

Use reliable sources for chronology and continuity.

Do not invent timelines.

Do not label a curated subset as the complete franchise.

Use verified TMDB identifiers where possible.

Expand coverage responsibly rather than padding the catalogue with incorrect entries.

## 18. BEFORE YOU WATCH AND AFTER YOU WATCH

Improve these features substantially.

Before You Watch should provide:

- Spoiler-free context.
- Relevant prerequisite titles.
- Important characters.
- Franchise placement.
- Necessary background information.
- Optional viewing recommendations.

After You Watch should provide:

- Spoiler-protected explanations.
- Important narrative connections.
- Ending context where verified.
- Relevant follow-up titles.
- Franchise connections.

Keep spoiler content collapsed by default.

Clearly distinguish spoiler-free and spoiler-containing sections.

Use original summaries and reliable sources.

Do not generate unsupported plot details.

For titles without verified editorial coverage, provide an honest and useful alternative rather than an empty section or fabricated explanation.

Prioritize major franchises and commonly explored titles.

## 19. PERSONAL CINEMA IDENTITY

Create a meaningful personal experience titled:

My Cinema Universe.

Support:

- Ranked top-five movies.
- Ranked top-five series.
- Favourite actors.
- Favourite directors.
- Favourite writers.
- Favourite composers.
- Favourite cinematographers.
- Favourite genres.
- Preferred languages.
- Preferred countries.
- Preferred industries.
- Favourite eras.
- Favourite cinematic universes.
- Preferred streaming platforms.
- Dislikes and exclusions.
- Optional biography.
- Optional public profile.

Allow easy editing.

Allow reordering ranked favourites through accessible controls and drag-and-drop where appropriate.

The profile must influence actual recommendations.

Do not treat these preferences as decorative profile fields.

Keep personal data private by default.

## 20. PERSONAL LIBRARY

Complete and verify:

- Watchlists.
- Favourites.
- Watched history.
- Viewing diary.
- Ratings.
- Reviews.
- Custom collections.
- Episode progress.
- Franchise progress.

Allow appropriate search, sorting and filtering.

Support poster-grid and compact-list presentations where useful.

Support private collections and optional shareable collections.

Provide meaningful empty states.

Use optimistic updates with proper rollback on failure.

Provide immediate confirmation for successful actions.

Provide undo for reversible actions where appropriate.

Do not require unnecessary page reloads.

## 21. ADVANCED DISCOVERY AND PERSONAL FEATURES

### Watch Together

Improve the existing URL-based shared preferences experience.

Where feasible using existing Supabase infrastructure, support:

- Shared discovery sessions.
- Individual participant preferences.
- Clear participant contributions.
- Shared constraints.
- Conflicting preference explanations.
- Group recommendations.
- Secure session sharing.

Do not claim real-time collaboration unless it is actually implemented and verified.

### Movie DNA

Create meaningful insights from real viewing activity and preferences.

Include relevant genres, languages, eras, industries and viewing patterns.

Do not display fake charts.

### Cinema Wrapped

Create accurate viewing summaries.

Address misleading limitations caused by sampling metadata from only 30 titles.

Use efficient aggregation and caching where appropriate.

Clearly identify incomplete statistics.

### Cinema Time Machine

Support browsing by year and decade.

Provide relevant language and country filters.

### Hidden Gems

Use meaningful popularity, rating and minimum vote thresholds.

Allow users to adjust constraints.

### Movie Connections

Provide useful connections through verified cast, crew, franchise and related-title information.

### Challenges

Calculate actual progress from watched records.

### Upcoming Radar

Provide reliable upcoming release information and followed-title tracking.

### Notifications

Improve the existing in-app alert experience.

Implement automated checks only where feasible within free infrastructure.

Clearly document limitations of background scheduling, email and push notifications.

Do not show fake alerts or fake notification counts.

## 22. FINAL DESIGN DIRECTION — D + E + F

Replace the previous general design direction with the following combination:

D — Personal Cinema Companion.

E — Modern Discovery Platform.

F — Minimal Luxury Cinema.

Use D for:

- Personal profile.
- Personal library.
- Movie DNA.
- Cinema Wrapped.
- Viewing history.
- Personal collections.
- Long-term user engagement.

Use E for:

- Homepage.
- Mood discovery.
- Search.
- Recommendations.
- Filters.
- Cinema exploration.
- Interactive browsing.

Use F for:

- Overall visual identity.
- Typography.
- Color system.
- Spacing.
- Navigation.
- Component refinement.
- Cinematic artwork presentation.
- Premium visual consistency.

The application should combine the product-quality principles of:

- Spotify: personalization and everyday usability.
- Apple TV: cinematic presentation.
- Letterboxd: personal cinema identity.
- MUBI: editorial sophistication.

These are conceptual quality benchmarks.

Do not copy their exact layouts, logos, branding or proprietary design assets.

CineHour must have its own identity.

## 23. STRICT ANTI-AI-DESIGN REQUIREMENTS

This is a non-negotiable requirement.

Remove all decorative emojis throughout the application.

Especially remove emojis from mood selections.

Do not use random decorative symbols.

Do not use repeated generic layer icons for cinematic universes.

Do not use meaningless arrows simply to fill card space.

Do not place an icon beside every heading.

Do not use random decorative badges.

Do not use:

- Generic AI-generated illustrations.
- Cartoon mood illustrations.
- Excessive gradients.
- Neon glow.
- Decorative floating objects.
- Artificial 3D objects.
- Generic glassmorphism.
- Excessive rounded cards.
- Repetitive bento grids.
- Random colorful components.
- Excessive pill-shaped elements.
- Fake testimonials.
- Fake metrics.
- Generic marketing copy.
- Oversized headings.
- Unnecessary borders.
- Excessive whitespace.
- Identical page compositions.
- Decorative charts.
- Generic admin dashboard layouts.

Use professional icons only when they communicate actual functionality.

Examples include search, bookmark, play, close, filter, settings and navigation.

Use real authorized movie posters, backdrops and personality photographs.

When artwork is unavailable, use a restrained, purposeful fallback.

Do not generate fake movie posters.

Do not substitute decorative symbols for relevant cinema artwork.

## 24. BRAND AND DESIGN SYSTEM

Product name: CineHour.

Tagline: Every mood has a movie.

Create a distinctive, restrained brand identity.

Improve the existing wordmark and brand symbol if necessary.

Avoid generic play-button and clapperboard logos.

Ensure the identity works at favicon and mobile navigation sizes.

Preserve the classic cinema color direction unless a carefully justified refinement improves accessibility or consistency.

Dark theme foundations:

- Background: #101010.
- Surface: #202020.
- Primary text: #F2E7D3.
- Brand crimson: #A62C2B.

Develop appropriate accessible neutral colors and accent variants.

Light theme:

- Warm ivory backgrounds.
- Refined off-white surfaces.
- Charcoal typography.
- Warm-gray secondary text.
- Restrained crimson accents.

Do not merely invert dark theme colors.

Use Space Grotesk for brand and display typography.

Use DM Sans for body text, controls and metadata.

Create consistent tokens for:

- Typography.
- Spacing.
- Colors.
- Borders.
- Radii.
- Shadows.
- Focus indicators.
- Motion durations.
- Breakpoints.
- Component states.

Update DESIGN_SYSTEM.md to reflect actual implementation.

## 25. SPACING, ALIGNMENT AND INFORMATION DENSITY

The existing application has excessive purposeless whitespace.

Correct this across every page.

Use a consistent 4px and 8px spacing system.

Desktop horizontal padding should generally adapt within approximately 32–64px.

Mobile padding should generally be approximately 16–20px.

Use sensible maximum content widths.

Avoid enormous unused side margins.

Avoid excessive vertical gaps between related elements.

Do not create huge headings followed by empty space.

Use consistent alignment between:

- Headings.
- Controls.
- Artwork.
- Metadata.
- Section content.
- Buttons.
- Filters.

Every page must have a logical visual hierarchy.

Do not randomly distribute components across available space.

Do not place unrelated sections beside one another without a meaningful relationship.

Use spacing to distinguish sections rather than enclosing every element in a bordered card.

Preserve purposeful breathing room.

Do not replace excessive whitespace with visual clutter.

Aim for professional information density.

Inspect actual laptop-sized layouts, not only large desktop screenshots.

## 26. APPLICATION SHELL AND NAVIGATION

Create a persistent, cohesive application structure.

Desktop navigation must provide clear access to:

- Home.
- Discover.
- Movies.
- Series.
- Universes.
- Explore.
- Library.
- Search.
- Profile.
- Theme settings.

Group secondary features logically.

Choose a refined header or compact sidebar structure based on actual usability and visual quality.

Do not overcrowd navigation.

Preserve context when navigating.

Make the current location obvious.

Use functional dropdowns where appropriate.

Ensure menus support keyboard navigation and dismissal.

Mobile navigation must be independently designed.

Use a persistent bottom navigation with appropriate primary destinations such as:

- Home.
- Discover.
- Explore.
- Library.
- Profile.

Use functional icons and concise labels.

Respect safe areas.

Ensure navigation does not cover content.

Keep global search easily accessible.

Use native-style mobile sheets for complex filters and secondary controls.

Do not simply shrink desktop navigation.

## 27. HOMEPAGE

The homepage must immediately communicate CineHour's discovery-first purpose.

Create a carefully composed hierarchy.

### Cinematic hero

Use actual movie artwork.

Provide relevant movie information and useful actions.

Keep the hero proportionate.

Do not occupy the entire viewport with one banner.

Avoid unnecessary auto-rotation.

### Signature mood discovery

Place mood discovery prominently near the top.

Users should immediately understand that CineHour helps them choose what to watch.

Include:

- Text-based mood selection.
- Natural-language input.
- Quick discovery action.
- Optional advanced preferences.

### Personalized sections

Where real user data supports them, include:

- Picked for you.
- Because you enjoyed a title.
- From your favourite directors.
- In your preferred languages.
- Available on your streaming services.
- Continue watching.

For guests, provide useful editorial and discovery entry points.

Do not show empty personalized sections.

### Cinema exploration

Include thoughtfully arranged sections for:

- Trending.
- Hidden gems.
- Regional cinema.
- World cinema.
- Cinematic universes.
- Upcoming releases.

Use varied layouts while maintaining consistency.

Avoid repeating identical horizontal rows endlessly.

## 28. MOOD DISCOVERY DESIGN

This must become the signature interaction of CineHour.

Use refined typography-led mood selection.

No emojis.

No cartoon illustrations.

No random mood symbols.

No bright unrelated mood colors.

Use elegant text controls for moods such as:

- Feel-good.
- Light-hearted.
- Intense.
- Emotional.
- Nostalgic.
- Mind-bending.
- Romantic.
- Adventurous.
- Comforting.
- Suspenseful.
- Inspiring.
- Thought-provoking.
- Escapism.
- Something different.
- Surprise me.

Preserve or improve the existing supported mood taxonomy.

Provide a natural-language discovery field.

Allow optional detailed filters.

Display interpreted preferences as editable constraints.

Update recommendations dynamically where appropriate.

Do not force users through unnecessarily long questionnaires.

Allow quick discovery and detailed discovery.

Recommendation results must include:

- Real poster or backdrop.
- Title.
- Year.
- Runtime.
- Language.
- Relevant rating.
- Genuine recommendation explanation.
- Verified streaming indicators.
- Save action.
- Feedback controls.

Allow users to refine results without restarting the entire discovery flow.

Handle overly restrictive filters gracefully.

## 29. MOVIE AND SERIES CATALOGUES

Create compact, polished catalogue pages.

Use:

- Proportionate page title.
- Short supporting description.
- Search.
- Filter controls.
- Sorting.
- Active filter indicators.
- Poster grid.
- Pagination or Load More.

Avoid oversized empty introductory sections.

Use approximately five to seven poster columns on wide desktop screens where appropriate.

Adapt intelligently to laptop widths.

Use two readable poster columns on most mobile screens.

Maintain consistent 2:3 poster ratios.

Do not stretch artwork.

Use compact, useful metadata.

Avoid surrounding every poster with a large generic card.

Reveal contextual actions on hover where appropriate.

Provide equivalent touch-accessible actions on mobile.

Preserve filters, results and scroll position when users open a title and return.

## 30. MOVIE AND SERIES DETAIL PAGES

Create immersive but practical detail pages.

Use a clear hierarchy.

Recommended order:

1. Cinematic backdrop and title information.
2. Poster and essential metadata.
3. Primary viewing and library actions.
4. Where to Watch.
5. Overview.
6. Before You Watch, where supported.
7. Cast and crew.
8. Trailers.
9. Related titles.
10. Franchise connections.
11. After You Watch, with spoiler protection.

Adapt this structure appropriately for different content types.

Do not display every section if it has no meaningful content.

Use concise, useful fallback states where necessary.

Main information should include:

- Title.
- Original title where relevant.
- Release year.
- Genres.
- Runtime.
- Original language.
- Country.
- Rating.
- Spoiler-conscious overview.

Primary actions should include appropriate controls for:

- Watchlist.
- Watched.
- Favourite.
- Rating.
- Trailer.
- Sharing.

Keep OTT availability prominently accessible.

Series pages must include organized season and episode navigation.

Support episode-level progress.

Avoid unnecessarily tall mobile heroes.

Ensure important information is visible without excessive scrolling.

## 31. CINEMATIC UNIVERSE PAGE DESIGN

Completely replace the current generic rectangular category layout.

Use artwork-led universe presentations.

Each universe entry should include:

- Relevant cinematic artwork.
- Franchise name.
- Concise description.
- Included title count.
- Personal progress where applicable.

Do not use repeated decorative layer symbols.

Use a visually engaging but restrained responsive layout.

Individual universe pages should include:

- Cinematic hero.
- Universe introduction.
- Release-order control.
- Chronological-order control where verified.
- Essential and optional filters.
- Personal progress.
- Phase and saga groupings.
- Interactive timeline.

Timeline entries should include:

- Poster.
- Title.
- Release year.
- Content type.
- Essential or optional status.
- Watched control.
- Relevant context.

Create a meaningful visual timeline.

Do not use plain generic tables for the primary experience.

Make mobile timelines easy to scan and interact with.

## 32. EXPLORE AND WORLD CINEMA

Create a dedicated, visually coherent cinema exploration experience.

Provide meaningful entry points for:

- Countries.
- Languages.
- Industries.
- Genres.
- Decades.
- Personalities.
- Hidden gems.
- Upcoming releases.
- Cinematic universes.

Use representative movie artwork.

Avoid stereotypical national imagery.

Cinema Time Machine should feel like exploring different eras of cinema.

Provide useful decade and year controls.

Display actual catalogue results.

Do not create decorative exploration pages without functional navigation.

## 33. PROFILE AND LIBRARY DESIGN

My Cinema Universe should feel expressive and personal.

Do not design it as a generic account settings dashboard.

Use ranked poster arrangements for favourite titles.

Provide easy editing and reordering.

Organize:

- Personal identity.
- Top-five movies.
- Top-five series.
- Favourite personalities.
- Cinema preferences.
- Movie DNA.
- Viewing statistics.
- Cinema Wrapped.
- Collections.
- Recent activity.

Only display statistics supported by real user data.

For new users, provide useful onboarding.

Library pages should be compact and practical.

Provide appropriate tabs, filters, search and sorting.

Allow users to move between watchlists, favourites, history, collections and progress without losing context.

## 34. PERSONALITY PAGES

Create professionally designed actor, director, writer, composer and other personality pages.

Include:

- Real profile photograph.
- Name.
- Profession.
- Available biography.
- Follow action.
- Known works.
- Filmography.
- Collaborations.
- Upcoming projects.

Allow role and release-period filtering where supported.

Use organized poster layouts.

Avoid fabricated biographical information.

Make personality links functional throughout movie and series pages.

## 35. SEARCH EXPERIENCE

Create a polished global search experience.

Support:

- Debounced suggestions.
- Movie results.
- Series results.
- Personality results.
- Relevant artwork.
- Keyboard navigation.
- Touch interaction.
- Clear result grouping.
- Recent searches where appropriate.
- Useful no-results states.

Desktop may use an elegant search overlay or compact integrated search.

Mobile should use a dedicated, readable search experience.

Avoid empty suggestion panels.

Handle slow network responses.

Prevent stale search results from replacing newer results.

## 36. CARD DESIGN AND INTERACTION ENGINEERING

Cards must be purpose-built for their content.

Do not use one generic card style for every feature.

Create appropriate patterns for:

- Movie posters.
- Series posters.
- Cinematic universes.
- Personality profiles.
- Editorial recommendations.
- Streaming providers.
- Personal collections.
- Viewing history.
- Franchise timelines.

Implement meaningful interactions.

Movie poster hover:

- Subtle artwork scaling.
- Useful contextual actions.
- Clear focus behavior.
- Optional quick preview.

Universe card hover:

- Subtle cinematic image movement.
- Relevant information.
- Clear interactive affordance.

Library interactions:

- Immediate visual feedback.
- Optimistic updates where safe.
- Undo where appropriate.

Discovery interactions:

- Responsive mood selection.
- Dynamic filtering.
- Smooth recommendation updates.

Do not make hover the only way to access important actions.

Support keyboard and touch equivalents.

Avoid excessive hover enlargement that overlaps adjacent content.

## 37. ANIMATIONS AND TRANSITIONS

The current application feels static and disconnected.

Implement professional motion that supports continuity and usability.

Use existing motion libraries where appropriate.

Support:

- Smooth page transitions.
- Persistent application shell.
- Poster-to-detail shared-element transitions where technically reliable.
- Cinematic universe card-to-detail transitions.
- Quick-view panel transitions.
- Filter expansion and collapse.
- Recommendation result transitions.
- Search overlay transitions.
- Dialog transitions.
- Mobile bottom-sheet transitions.
- Watchlist confirmation.
- Theme transitions.
- Content-shaped skeleton loading.

Ordinary microinteractions should generally use approximately 150–250ms.

Larger transitions may be slightly longer when useful.

Do not delay access to content for animation.

Avoid:

- Scroll hijacking.
- Excessive parallax.
- Cursor-following decoration.
- Constant animation.
- Unnecessary bouncing.
- Excessive spinning.
- Forced page reveals.
- Animation-induced layout shifts.

Respect prefers-reduced-motion.

Maintain performance on ordinary mobile devices.

Use graceful fallbacks if advanced shared-element transitions are unreliable.

## 38. PAGE HANDOVERS AND CONTINUITY

This is a major requirement.

Pages must not feel disconnected.

When a user opens a movie from search, discovery, catalogue or library:

- Preserve the originating context.
- Preserve relevant filters.
- Preserve the previous scroll position.
- Preserve search input.
- Preserve recommendation state where appropriate.
- Provide predictable back navigation.

When returning from a detail page, the user should not be forced to restart browsing.

When switching tabs, preserve useful state.

When authentication is required, return the user to the intended action after successful login where appropriate.

When saving a title, update relevant visible library state.

When preferences change, update dependent recommendation sections.

When changing streaming regions, refresh relevant provider information.

Avoid unnecessary full-page reloads.

Avoid abrupt blank screens.

Use appropriate client and server state management.

## 39. LOADING, EMPTY, ERROR AND OFFLINE STATES

Every major feature must support realistic network and data conditions.

Loading:

- Use layout-matched skeletons.
- Preserve page structure.
- Avoid large blank areas.

Empty:

- Explain why the section is empty.
- Provide a relevant next action.
- Avoid showing meaningless placeholders.

Errors:

- Use clear, concise messages.
- Provide retry where appropriate.
- Preserve user input.
- Distinguish different failure causes.

Offline:

- Clearly identify offline functionality.
- Preserve supported local interactions.
- Do not present stale data as current.

Avoid leaving large empty sections merely because an API failed.

Do not hide critical failures.

Do not use fake content to make failed functionality look complete.

## 40. RESPONSIVE DESIGN

Independently design and inspect desktop and mobile experiences.

Test at:

- 360px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Also inspect common laptop viewport heights.

Verify:

- Navigation.
- Hero layouts.
- Search.
- Poster grids.
- Mood controls.
- Filters.
- Recommendation results.
- Movie details.
- OTT providers.
- Universe timelines.
- Profile editing.
- Library.
- Dialogs.
- Bottom sheets.
- Authentication.
- Forms.

No horizontal overflow.

No clipped text.

No overlapping components.

No inaccessible controls.

No excessively small text.

No important functionality hidden only because the device is mobile.

Use appropriate touch targets.

The mobile experience should feel like a well-designed native application.

## 41. ACCESSIBILITY

Ensure:

- Semantic structure.
- Appropriate heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels.
- Screen-reader-compatible controls.
- Meaningful alternative text.
- Sufficient color contrast.
- Accessible dialogs.
- Focus management.
- Reduced-motion support.
- Accessible error messages.
- Touch-friendly controls.

Do not rely solely on automated accessibility tests.

Manually inspect representative keyboard workflows.

Avoid decorative icons being announced unnecessarily.

## 42. PERFORMANCE

Maintain a fast, responsive application.

Optimize:

- Movie artwork loading.
- Responsive image sizes.
- Lazy loading.
- Server and client component boundaries.
- Bundle sizes.
- API caching.
- Duplicate requests.
- Database queries.
- Search debouncing.
- Rendering efficiency.
- Animation performance.
- Layout stability.

Avoid unnecessary client-side JavaScript.

Do not introduce heavy libraries solely for decorative effects.

Do not preload excessive movie artwork.

Ensure slow networks remain usable.

Evaluate performance using appropriate available tools.

Do not fabricate Lighthouse or performance scores.

## 43. SECURITY AND PRIVACY

Preserve and improve existing security architecture.

Verify:

- No exposed secret credentials.
- Correct environment handling.
- Secure authentication.
- Row-level security.
- Account isolation.
- Private-by-default profiles and collections.
- Owner-only data modification.
- Input validation.
- Safe external URLs.
- Appropriate security headers.
- Safe handling of user-generated content.
- Protection against unauthorized data access.
- Appropriate rate limiting where feasible.

Do not weaken policies to make tests pass.

Do not use service-role credentials in browser code.

Do not log sensitive user data.

Do not delete or overwrite existing user data without explicit approval.

## 44. PWA AND CROSS-DEVICE EXPERIENCE

Preserve and improve the existing PWA.

Verify:

- Manifest.
- Application name.
- Icons.
- Theme colors.
- Installation compatibility.
- Standalone behavior.
- Service worker.
- Offline fallback.
- Update behavior.
- Safe caching.

Avoid caching private authenticated data in a way that exposes it to other users.

Verify logout behavior.

Support account-based synchronization through Supabase.

The website must eventually be accessible from laptop and mobile without requiring my laptop to remain running.

Do not claim physical device installation has been verified unless actually tested.

## 45. FREE INFRASTRUCTURE REQUIREMENT

Keep the project compatible with free infrastructure wherever practical.

Use existing services:

- TMDB.
- Supabase free tier.
- Vercel-compatible free hosting.
- Existing open-source dependencies.

Do not introduce paid AI APIs.

Do not subscribe to paid services.

Do not make financial commitments.

Respect service terms, quotas, licensing and attribution requirements.

Document practical free-tier limitations.

If a feature genuinely requires paid infrastructure for complete implementation, provide a practical free alternative or clearly explain the limitation.

Do not silently implement an architecture that will generate unexpected costs.

## 46. REAL PRODUCT QUALITY STANDARD

Evaluate every feature from the perspective of a real everyday user.

Can the user:

- Open CineHour and immediately understand its purpose?
- Discover a movie based on mood?
- Search worldwide cinema?
- Filter by available streaming services?
- Open a movie and understand where to watch it?
- Explore connected cinematic universes?
- Save titles without unnecessary steps?
- Return to previous results without losing context?
- Maintain a meaningful personal cinema profile?
- Use the application comfortably on mobile?
- Trust the information displayed?
- Return regularly and find value?

Do not optimize merely for the number of implemented routes or components.

A feature is not complete because:

- A route exists.
- A database table exists.
- A button is visible.
- A mock test passes.
- A screenshot looks acceptable.
- A placeholder section exists.

A feature is complete only when the intended user workflow functions reliably within its documented scope.

## 47. REQUIREMENT AUDIT AND STATUS TRACKING

Update IMPLEMENTATION_STATUS.md throughout development.

Audit all 50 requirements.

For every requirement document:

- Current implementation.
- User-facing interface.
- Working interactions.
- Real data integration.
- Persistence where applicable.
- Error handling.
- Mobile usability.
- Accessibility.
- Security.
- Test evidence.
- Remaining limitations.

Use explicit statuses:

- Fully verified.
- Partially verified.
- Implemented but untested.
- Blocked.
- Missing.

Do not mark live features fully verified using only mocked API responses.

Do not mark authenticated features fully verified using only local database tests.

Do not inflate completion percentages.

Preserve honest distinctions between implementation and verification.

## 48. VISUAL QUALITY AUDIT

Inspect the actual existing screenshots and application before redesigning.

Capture new screenshots after improvements.

Include:

- Desktop homepage.
- Mobile homepage.
- Desktop discovery.
- Mobile discovery.
- Recommendation results.
- Movie catalogue.
- Series catalogue.
- Movie detail page.
- Series detail page.
- OTT availability.
- OTT error state.
- Cinematic universe overview.
- Individual universe timeline.
- World cinema.
- Personality page.
- Personal profile.
- Personal library.
- Watch Together.
- Movie DNA.
- Authentication.
- Light theme.
- Dark theme.

Inspect the actual screenshots.

Do not merely generate screenshots and declare success.

Look for:

- Excessive whitespace.
- Misalignment.
- Poor typography.
- Random symbols.
- Decorative emojis.
- Generic AI-generated design patterns.
- Repetitive cards.
- Clipped content.
- Inconsistent spacing.
- Poor artwork composition.
- Weak information hierarchy.
- Unnecessary borders.
- Poor mobile layouts.
- Empty sections.
- Inconsistent component states.

Fix visible problems.

Repeat visual inspection where necessary.

## 49. FUNCTIONAL AND END-TO-END TESTING

Run and improve appropriate tests.

Include:

- ESLint.
- TypeScript.
- Unit tests.
- Database tests.
- Playwright tests.
- Production build.

Test actual live integrations separately.

Verify complete workflows:

### Guest workflow

Open homepage.

Select mood.

Apply filters.

Receive recommendations.

Open movie.

Inspect OTT information.

Save to guest watchlist.

Return to previous results.

Refresh and verify persistence.

### Authenticated workflow

Register or sign in using a suitable verified account.

Create or edit profile.

Save preferences.

Rank favourite movies.

Save a movie.

Mark watched.

Create a collection.

Rate a title.

Refresh.

Sign out.

Sign in again.

Verify persistence.

### Cross-session workflow

Use two independent browser sessions.

Modify a saved record in one.

Verify the updated account state in the other.

### Series workflow

Open a series.

Navigate seasons.

Mark episodes watched.

Verify progress persistence.

### Universe workflow

Open a cinematic universe.

Change viewing order.

Apply essential filter.

Mark titles watched.

Verify progress.

### OTT workflow

Open movie and series titles with known provider data.

Change streaming region.

Verify actual provider responses.

Verify unavailable-data handling.

Verify provider filters.

### Mobile workflow

Exercise navigation, search, discovery, filters, movie details, OTT, library and profile editing.

### Failure workflow

Simulate appropriate network and API failures.

Verify loading, retry, recovery and state preservation.

### Security workflow

Verify account isolation.

Verify private collections.

Verify owner-only writes.

Verify no secret leakage.

Do not fabricate successful test results.

Fix regressions.

## 50. DEPLOYMENT READINESS

Do not publicly announce or launch CineHour as a completed product while critical workflows remain broken.

Prepare secure deployment configuration.

Use an unannounced preview deployment where appropriate and authorized.

Verify:

- Production environment variables.
- TMDB connectivity from hosting network.
- Supabase database connectivity.
- Authentication callbacks.
- Production Site URL.
- Redirect URLs.
- HTTPS.
- PWA behavior.
- Provider availability.
- Account persistence.
- Responsive layouts.

Remember that a preview URL is not necessarily private.

Do not claim access protection unless configured and verified.

Preserve .env.local.

Ensure credentials are excluded from Git and compiled client assets.

Review Git history for accidental secret exposure where practical.

Do not push, publish or modify external account settings without appropriate authorization.

Provide exact manual actions only when required.

## 51. AUTONOMOUS DEVELOPMENT STRATEGY

Continue independently.

Do not ask unnecessary design questions.

The design direction is finalized as D + E + F.

Make sensible engineering decisions consistent with this specification.

Inspect the repository.

Establish the current baseline.

Identify actual blockers.

Create an implementation plan.

Implement fixes.

Improve the frontend.

Complete missing functionality.

Test continuously.

Fix regressions.

Update documentation.

Do not stop after producing a plan.

Do not stop after identifying issues.

Do not spend excessive time repeating already completed work.

Do not unnecessarily replace working backend architecture.

Use parallel independent work where supported.

Prioritize correctness, reliability and product quality over an arbitrary completion deadline.

If a genuine external dependency requires my action, continue other work and clearly document the required intervention.

## 52. FINAL DELIVERY REPORT

At the end, provide a clear and honest report containing:

1. Major functionality completed.

2. Original 50-requirement audit.

3. Previously blocked requirements resolved.

4. Remaining blocked requirements.

5. Previously partial requirements improved.

6. Live TMDB connectivity results.

7. OTT availability results.

8. Hosted Supabase verification.

9. Authentication results.

10. Account persistence results.

11. Cross-session synchronization results.

12. Cinematic universe improvements.

13. Recommendation improvements.

14. Personal profile and library improvements.

15. Design system changes.

16. Homepage redesign.

17. Discovery redesign.

18. Movie and series page redesign.

19. Universe page redesign.

20. Mobile experience improvements.

21. Interaction and transition improvements.

22. Accessibility results.

23. Performance results.

24. Security verification.

25. Actual automated test results.

26. Actual live integration test results.

27. Screenshot locations.

28. Deployment readiness.

29. Exact remaining limitations.

30. Exact manual actions required.

Include relevant file paths.

Update README.md.

Update DESIGN_SYSTEM.md.

Update IMPLEMENTATION_STATUS.md.

Update other relevant project documentation.

Do not claim production readiness if critical features remain unverified.

## 53. FINAL ACCEPTANCE STANDARD

The final CineHour application must:

- Look professionally designed.
- Have a distinctive cinematic identity.
- Not resemble a generic AI-generated website.
- Have no decorative emojis.
- Have no meaningless repeated symbols.
- Have no excessive purposeless whitespace.
- Have properly structured pages.
- Have consistent typography and alignment.
- Have purposeful cards and artwork.
- Have smooth, meaningful interactions.
- Have polished page transitions.
- Preserve browsing context.
- Have working live catalogue functionality where connectivity permits.
- Display real regional OTT availability.
- Provide useful personalized recommendations.
- Support meaningful cinema exploration.
- Support reliable personal libraries.
- Support secure account persistence.
- Work comfortably on laptop and mobile.
- Handle loading and errors professionally.
- Account for all 50 original requirements.
- Provide honest verification evidence.
- Remain compatible with practical free infrastructure.

Most importantly:

CineHour must feel like a real primary consumer website that people would choose to use every day.

Not an AI-generated demonstration.

Not a collection of incomplete pages.

Not merely a visually attractive prototype.

A genuinely useful, reliable, distinctive and professionally engineered cinema companion.

Begin implementation immediately.
\
## 54. UNATTENDED AUTONOMOUS EXECUTION

I do not want to continuously monitor this development session or repeatedly approve routine actions.

Operate as autonomously as the configured environment permissions allow.

You are authorized to perform routine development operations within the existing CineHour workspace, including:

- Reading project files.
- Creating and editing project files.
- Refactoring components.
- Installing necessary free and reputable dependencies.
- Running development servers.
- Running local production builds.
- Running lint and TypeScript checks.
- Running automated tests.
- Running Playwright browser tests.
- Capturing and inspecting screenshots.
- Testing existing configured API integrations.
- Reading existing environment configuration securely.
- Performing non-destructive database verification.
- Updating project documentation.
- Creating local Git commits.
- Fixing errors and regressions.
- Restarting project processes when necessary.

Make independent technical and design decisions consistent with the complete master specification.

Do not repeatedly ask for confirmation regarding routine implementation decisions.

Do not stop after completing an individual milestone.

Continue through the remaining milestones automatically.

If a particular operation requires manual permission or external account access:

1. Determine whether a safe alternative exists.
2. Continue other independent development tasks.
3. Record the blocked operation.
4. Consolidate necessary manual actions into a single final report wherever possible.

Do not repeatedly retry blocked operations.

Do not bypass security restrictions or approval mechanisms.

Do not:

- Delete existing user data.
- Destructively reset databases.
- Modify unrelated projects.
- Change system-wide settings.
- Expose credentials.
- Purchase services.
- Introduce paid dependencies.
- Publicly deploy without authorization.
- Force-push or rewrite existing Git history.

Maintain progress in project documentation so development can resume safely if interrupted.

Do not impose an artificial time limit.

Continue implementing, testing, reviewing and refining until the specification has been addressed as comprehensively as possible within the available environment.

The goal is maximum safe autonomous progress with minimum manual intervention.
begin immediately