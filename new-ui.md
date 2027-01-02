# New UI: home page revision

Revised 2027-01-02 from the user's feedback and answers. **Implemented on 2027-01-02.**

The first redesign (commit `bf19c84`) copied the profile PDF page by page, and the user rejected it: a home page is not a print profile. The profile is still the reference for brand, copy and imagery, not for page structure. The old plan is in git history.

## How to use this file

1. Read it with `AGENTS.md` (read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code).
2. Open both PDFs in `references/` for brand, copy and imagery.
3. Work one phase at a time, tick the boxes, and update **Status**.
4. Do not commit or push unless the user asks. Never commit the original Drive photos: the GitHub repo is public.

## Status

- [x] Phase 1: structure and order
- [x] Phase 2: compact sections
- [x] Phase 3: Arabic default, loading screen, mobile polish
- [x] Phase 4: verification and screenshots for the user (2027-01-02)

Notes from implementation:
- Home is `src/components/home/Sections.tsx` and `Home.module.css`. Entrances are CSS scroll-driven animations (no GSAP); browsers without `animation-timeline` show the content without them.
- The floating quote button shows from About to the end of Projects, so it never covers the contact form or footer.
- About 9.5 screens at 390x844 (target was 12 to 14).
- Lint: 4 warnings, all older than this work (baseline 5).

## Why it changes (live site at 390x844, 2027-01-02)

- About 41 screens long. Projects take about 21; Clients appear around screen 36.
- Print furniture: index, full divider pages, "PROFILE" back cover, "WHY / BU" picture.
- Repeated headings (About, Mission, 22 times "Our Projects") and repeated contact blocks.
- Both languages shown together despite the language switch.
- Sideways-swipe service groups have only a cut-off card as a cue.
- A black loading screen covers the white page for about 2 s.

## Decisions (2027-01-02)

| Topic | Decision |
|---|---|
| Goal | Showcase the company and get quotation requests. |
| Reference | The profile PDF: colors, type, copy, photos, artwork. No other reference site. |
| Default language | Arabic. The AR/EN switch stays, and a saved choice still wins. |
| Titles | One language at a time on the home page. Brand artwork (logo, Year of Water mark) stays as drawn. |
| Hero | The green umbrella with two buttons. |
| Loading screen | Remove. |
| Year of Water 2027 | Slim banner. |
| Numbers strip | None: the profile has no "500+ events, 15+ countries, 16 years" figures. |
| Featured projects | 6, with IEC in its latest edition (2026). |
| Other pages | Layout changes postponed. Home links to the pages as they are. |
| Carried over | Work on `main`. 29LT Bukra when licensed files arrive. Vision stays removed. |

## Home page

Target: about 12 to 14 phone screens.

| # | Section | Content |
|---|---|---|
| 1 | Hero | `brand/umbrella-top.svg`, "تحت مظلة واحدة" / "Under One Umbrella", the existing cover subtitle, buttons "Get a quote" (`/quote`) and "Our work" (`#projects`). This holds the only `h1`. Replaces both the cover and the Under One Umbrella section; the cover line drawing goes. |
| 2 | Year of Water | Slim banner. |
| 3 | Clients | About 18 logos (first in profile order), "Show all" expands the rest in place (`<details>`). This is the only logo block. |
| 4 | About | One short block: the profile's About and Mission text. No signature pages or second heading. |
| 5 | Services | 9 compact cards (photo and name), all visible, no sideways swipe. Each links to `/services`. |
| 6 | Weddings | Stage photo, short intro, the 6 services. |
| 7 | Why BU | The 6 points in a grid. No "WHY / BU" picture. |
| 8 | Projects | 6 featured cards in the umbrella frame, then "View all 22" (`/projects`). |
| 9 | Contact | The existing `ContactSection` only (form, phone, email, map). |
| 10 | Footer | Existing footer. |

Featured projects, by slug: `riyadh-season`, `italian-super-cup`, `world-nomad-games`, `chess-championship`, `hajj-hackathon`, `iec-360` (this is "IEC Tujjar, 3rd Edition – 2026", the latest IEC).

Removed: index (الفهرس), all section dividers, repeated section headers, back cover.

Each section gets one heading: umbrella icon, section color, current language.

## Plan

### Phase 1: structure and order

- [x] Reorder `src/app/(root)/page.tsx` to the table above.
- [x] Remove the index, dividers, `SectionHeader` pairs and back cover.
- [x] Merge the cover and Under One Umbrella into the hero.

### Phase 2: compact sections

- [x] Clients, About, Services, Weddings, Why, Projects and Contact as in the table.
- [x] Delete home components, CSS and images that nothing imports any more (`grep` first).

### Phase 3: language, loading, polish

- [x] Arabic default: `src/app/layout.tsx` uses Arabic unless the `bu-lang` cookie is `en`. This is site-wide. Check `LangContext` and saved-choice handling match.
- [x] Remove `LoadingScreen`; the hero animates on load.
- [x] Lighter animation: one entrance per block, none that delays reading. Reduced motion and no-JavaScript still show everything.
- [x] A small "Get a quote" button, home page only, once the hero scrolls away. It must not collide with the WhatsApp button.

### Phase 4: verification

- [x] `npm run lint` before the first change, to record the baseline.
- [x] `npm run build`, `node scripts/check-content.mjs`, lint shows nothing new.
- [x] Screenshots at 360, 390 and 1440 px in Arabic and English; no horizontal scroll.
- [x] Count the screens at 390x844.
- [x] Other pages still look right with Arabic as default.
- [x] Show the user the screenshots before any commit.

## Reference

- `AboutIntroSection`, `WhySection`, `ClientsSection` are also used by `/about`; `ServicesTitle`, `ServicesListSection` by `/services`; `ContactSection` by `/contact`; `StickyNavbar` and `FooterSection` by many pages. Do not change their layout.
- Home components are in `src/components/home/`. Artwork is in `public/images/brand/`. Type and color variables are in `globals.css`.
- Filter `weddings` out of `SERVICES_DATA` in the services cards.
- Copy is verbatim from the profile. Arabic does not extract correctly from the PDF: read it from the rendered page.
- Faces blurred in the profile must be blurred on the site, especially children.
- Photos: originals in `~/Downloads/BU-image-library/`. JPEG, longest side at most 1920 px, metadata stripped. `next.config.ts` serves quality 90.

## Open items (ask the user, do not assume)

- The page metadata in `(root)/page.tsx` and `layout.tsx` still claims "500+ events, 15+ countries, 16 years", which the profile does not have.
- 29LT Bukra web font files (Light, Regular, Bold) and a licence that covers the website and a public repo.
- `public/videos/BU-2.mp4` and `public/videos/IEC EXPO.mp4` (about 146 MB) are not referenced in `src`. Delete only after an explicit yes.
- Two profile service photos are not in the Drive folder (STC signing, event hall); the site keeps its current photos.
