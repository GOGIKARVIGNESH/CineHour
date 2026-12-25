# CineHour 2.0 design system

The design combines a personal cinema companion, modern discovery, and restrained cinematic presentation. The homepage pairs the finder with a single editorial spotlight. Collections, rankings and the diary use denser reading layouts. Franchise overviews and title pages give artwork space where it explains the content.

## Foundations

- The dark theme uses `#101010` for the base, `#191919` and `#202020` for surfaces, and `#F2E7D3` for main text. Crimson `#A62C2B` anchors the brand. Buttons and links have their own contrast-adjusted colors. Warm ivory, charcoal and warm gray define the light theme.
- Space Grotesk Variable supplies the wordmark and headings. DM Sans Variable supplies body copy, metadata and controls. The monogram pairs the C and H and is shared by navigation, PWA icons and the social card.
- Use the 4 px spacing scale with recurring steps of 8, 16, 24, 32 and 48 px. Desktop outer gutters range from 32 to 64 px, followed by 20 px on tablets and 16–20 px on phones.
- Controls use a 5 px radius, visible focus outlines and short action labels. Borders separate content where grouping matters. Keep labels or pressed states visible without relying on color.

## Interaction patterns

- Use text for moods. The chooser allows up to five selections and describes the limit. The discovery prompt and editable filters remain accessible without navigating through a questionnaire.
- Film and series posters use a consistent 2:3 ratio. Links back from a title restore the originating filters and target the poster position. Desktop poster motion stays within the image boundary.
- Use sourced backdrops to identify franchises. Distinguish titles with typography, dates, media type, and essential or optional labels. Use meaningful cover and timeline art.
- Keep provider results close to viewing actions. Region changes refresh in place. Group services by availability category and show JustWatch attribution beside the aggregated link.
- Keep main navigation persistent. Mobile uses bottom navigation and a native modal filter sheet with focus management and Escape dismissal. Motion uses short opacity and transform transitions and respects reduced-motion preferences.
