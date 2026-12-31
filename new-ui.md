# New UI: home page redesign from the 2027 profile

Approved by the user on 2026-12-31. No app code had been changed when this was written.

## How to use this file

1. Read it with `AGENTS.md` (read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code).
2. Open both PDFs in `references/`. They are the source of truth for design and copy.
3. Work one phase at a time, tick the boxes, and update **Status**.
4. Do not commit or push unless the user asks. The PDFs in `references/` are committed. Never commit the original Drive photos: the GitHub repo is public.

## Status

- [x] Phase 0: sync `main`, add references
- [x] Phase 1: brand basics
- [x] Phase 2: artwork export
- [ ] Phase 3: shared pieces
- [ ] Phase 4: home page sections
- [ ] Phase 5: photos (**blocked until the user gives the folder path**)
- [ ] Animation (built together with phases 3 and 4)
- [ ] Phase 6: verification

Phases 1 to 4 do not need the Drive photos. Use current repo images or placeholders until Phase 5.

## Decisions

| Topic | Decision |
|---|---|
| Source of truth | Always follow the profile PDF. Where the site or the guidelines differ from it, the profile wins. |
| Branch | Work on `main`. `origin/dev` is merged into it. |
| Fonts | Use the profile's font, 29LT Bukra, on the whole site, from licensed web font files (see Open items). Do not extract it from the PDF: it is a commercial font. Keep Amazing Grotesk and Cairo until the files arrive. |
| Light body text | Add Cairo Light (300) Latin subset. The repo's Cairo files cover Arabic only. |
| Drive photos | The user downloads and extracts them. Ask for the path. |
| Icons and drawings | Export SVGs from the PDFs. |
| Scope | New colors and type scale apply to the whole site. New layout applies to the home page only. |
| Language | Keep the AR/EN switch. Section titles show both languages; body text follows the switch. The user confirmed this exception to the profile. |
| Vision | Remove. It is not in the profile. The About page has no Vision either, so it leaves the site. |
| Year of Water 2027 | Include. |
| Services | All 9 groups stacked; each group swipes sideways on phones. |
| Projects | All 22 on the home page, in profile order, so no "See all" link. Remove the full-screen slider. |
| Contact | Profile contact block, with the existing form below it. |
| Page style | Responsive sections based on the profile, not fixed A4 slides. |
| Animation | Everything on the home page is animated, to a professional standard. See **Animation**. |

## Open items (ask the user, do not assume)

- 29LT Bukra web font files (Light, Regular, Bold) and a licence that covers the website. The repo is public, so check that the licence allows committing them.
- `public/videos/BU-2.mp4` and `public/videos/IEC EXPO.mp4` (about 146 MB) are not referenced in `src`. Delete only after an explicit yes.
- The cover subtitle "إدارة وتنظيم المعارض والمؤتمرات" has no English version in the profile. Proposed: "Exhibitions & Conferences Management and Organisation".

## Phase 1: brand basics

### Colors

Define once as CSS variables in `src/app/globals.css` and use the variables everywhere.

| Variable | Value | Used for |
|---|---|---|
| `--bu-green` | `#638C1C` | Primary; About, Mission |
| `--bu-dark` | `#282828` | Text, dark surfaces |
| `--bu-white` | `#FFFFFF` | Page background |
| `--bu-blue` | `#2374BA` | Services |
| `--bu-gold` | gradient `#C5A03D, #D4B052, #F1D88A, #DDBB55, #C6A13E` | Weddings |
| `--bu-burgundy` | `#841724` | Why BU, and the big titles on every divider |
| `--bu-purple` | `#843175` | Projects |
| `--bu-yellow` | `#DDC831` | Clients |
| `--bu-red` | `#E90529` | Contact |

- [x] Replace the old greens `#057A02`, `#3DCC60`, `#4ADE80`, `#00C96E`, `#A3E635` and their `rgba()` forms.
- [x] Replace near-black `#050505` / `#0A0A0A` with `--bu-dark`.
- [x] Replace the unused-looking blue `--color-primary` tokens.
- [x] Remove the `prefers-color-scheme: dark` block so the site stays light.
- [x] Leave the WhatsApp green `#25D366` and the form error red.

Files with old greens: `styles/hero.css`, `app/not-found.module.css`, `components/LoadingScreen.module.css`, the `.module.css` files of CareerForm, Contact, ContactHero, Footer, ProjectDetail, ProjectsGallery, QuoteForm, QuoteHero, ServicesList, ServicesTitle, Why, AboutIntro and WorkSlider, plus `CareerFormSection.tsx`, `ContactSection.tsx` and `QuoteFormSection.tsx`.

Yellow and gold on white are about 1.7:1 contrast. Use them for frames, lines and icons; keep text `--bu-dark`.

### Type and spacing

The profile uses 36 / 21 / 18 / 12 pt on an 842 px wide page. Starting web values:

| Role | Value |
|---|---|
| Main heading | `clamp(2rem, 4.3vw, 3.75rem)` |
| Subheading | `clamp(1.375rem, 2.5vw, 2.25rem)` |
| Intro text | `clamp(1.125rem, 2vw, 1.5rem)`, weight 300 |
| Body text | `clamp(1rem, 1.4vw, 1.125rem)`, weight 300 |
| Side gutter | `max(20px, 3.6%)` (the profile's safe area) |

- [x] Add the Cairo Latin 300 woff2 to `public/fonts` with a Latin `unicode-range`.
- [x] Amazing Grotesk has only the Demi weight, so light text must use Cairo.

Done in Phase 1:

- Type variables are in `globals.css`: `--text-heading`, `--text-subheading`, `--text-intro`, `--text-body`, `--font-light`, `--gutter`. Use them in the new home components. `--gutter` is not applied to existing layouts.
- Text on green buttons is white, and hover darkens the green.
- Service card descriptions keep their small size: the cards have fixed heights.
- Lint baseline before Phase 1: 1 error (`WorkSliderSection.tsx`) and 7 warnings.

## Phase 2: artwork export

Tool: `pdftocairo -svg -f N -l N <pdf> out.svg` exports a whole page; then keep only the needed paths. Put results in `public/images/brand/`.

| Artwork | Source |
|---|---|
| Logo, primary and short | Guidelines p4 (white version p9) |
| General icons and umbrella icons | Guidelines p6 |
| Three-photo frame shapes | Guidelines p5 |
| Cover line drawing | Profile p1 (the background squares are raster; recreate them in CSS) |
| Large green umbrella | Profile p2 |
| Year of Water mark | Profile p4 |
| Octagon photo frame outline | Profile p28 |
| Client logos: Sela | Profile p51 |
| Client logos: KME, ESC, Al-Khibra law firm, Ezz Arabia Real Estate | Profile p52 |

- [x] Open each SVG and compare it with the PDF page.
- [x] Keep files small: one shape per file, no leftover page content.

Done in Phase 2 (files in `public/images/brand/` unless noted):

- Logos: `logo`, `logo-short`, `logo-white`, `logo-short-white`.
- `umbrella-{about,services,weddings,why,projects,clients,contact}.svg`: the Index umbrellas from profile p3, already colored. About is the large one.
- `umbrella-top.svg` (flat green umbrella, no shadow: add it in CSS), `cover-drawing.svg` (63 filled paths, no strokes, so reveal it part by part), `water-mark.svg`, `water-rings.svg` (full page).
- Divider layers `frame-panel-1..3`, `frame-swoosh`, `frame-line`, `frame-triangle`: all share one viewBox, so stack them at the same size. Use them as CSS masks; the fades are transparency.
- `frame-octagon.svg`: mask for `UmbrellaFrame`.
- `icons/<service slug>-<1..3>.svg`: N follows the `features` order in `services.ts`. Wedding icons: `icons/weddings-{venue-setup,planning,hospitality,design,photography,lighting}.svg`; draw their gold rings in CSS.
- The 5 missing client logos are PNGs in `public/images/clients/`, like the other 48 (ESC is 1.8 MB as SVG): `sela`, `kme`, `esc`, `al-khibra`, `ezz-arabia`. Not yet listed in `ClientsSection.tsx`.

## Phase 3: shared pieces

Put new home components in `src/components/home/`.

- [ ] `SectionDivider`: three slanted photo panels with the accent shape, thin line and corner triangle in the section color; Arabic title, short rule, English title. Use `next/image` with a CSS mask from the exported shapes. Keep the same shape on phones.
- [ ] `SectionHeader`: English left, thin line, Arabic right, in the section color. Force `dir="ltr"` so it does not flip.
- [ ] `UmbrellaFrame`: photo masked to the octagon, with a soft `drop-shadow` on a wrapper.

## Phase 4: home page

Order of `src/app/(root)/page.tsx`. "PDF p" is the page index in the PDF, which is one higher than the printed number.

| # | Section | PDF p | Notes |
|---|---|---|---|
| 1 | Cover | 1 | Logo, drawing, "مظلة الأعمال", subtitle, the two current buttons. Replaces `HeroSection`; keep `LoadingScreen`. This holds the page's only `h1`. |
| 2 | Under One Umbrella | 2 | Both languages. Replaces `ScrollRevealText`. |
| 3 | Index | 3 | Jump links with colored umbrella icons: About green, Services blue, Weddings gold, Why burgundy, Projects purple, Clients yellow, Contact red. |
| 4 | Year of Water 2027 | 4 | Full-width artwork. |
| 5 | About | 5–7 | Divider, then "من نحن / About Us" framed text signed "مظلة الأعمال / BU Team". |
| 6 | Mission | 8–9 | Divider, then Mission text. Replaces `StackSection` (Vision and Mission). |
| 7 | Services | 10–20 | Divider (p10), 9 groups, closing photo divider (p20). Each group: title in both languages, 3 columns of icon, label, photo. |
| 8 | Weddings | 21–23 | Gold divider, intro text with gold side bar, rounded stage photo, 6 services with ringed icons. |
| 9 | Why BU | 24–26 | Dark dunes "WHY / BU", then the logo with 6 points around it (a simple grid on phones). |
| 10 | Projects | 27–49 | Purple divider, all 22 projects, one per profile page. Each frame links to its project page. Copy is verbatim from the profile. |
| 11 | Clients | 50–52 | Yellow divider, static grid of 53 logos on white (not a marquee). |
| 12 | Contact | 53 | Phone, email, website, country; then the existing form and office address. |
| 13 | Back cover | 54 | Square-pattern background, logo, "PROFILE" tab; then the existing footer. |

### Data

- Services: `SERVICES_DATA` has 10 entries; the 10th is `weddings`. Filter it out of section 7. Keep it in the data because `/services` and the footer use it.
- Weddings' 6 services (EN): Venue Setup & Production; Planning & Vendor Management; Hospitality & Guest Experience; Design of Visual Identity & Decorations; Photography & On-Site Coordination; Lighting, Sound & Wedding Programme.
- Projects, in profile order (p28–49): `chess-championship`, `ksu-dentistry-ceremony`, `hajj-hackathon`, `sap`, `riyadh-season-sponsors-ceremony`, `suse-experts-days`, `anime-key`, `mada`, `otr-elkalam`, `world-nomad-games`, `thiqah`, `iec-expo-2022`, `iec-expo-2024`, `iec-360`, `princess-nourah-graduates-forum`, `dental-society-kafd`, `rice-bull-riding-co`, `founding-day-brooke-house`, `italian-super-cup`, `camel-club`, `sata-liwan`, `riyadh-season`.
- Clients: the list is in `ClientsSection.tsx` (48). Add the 5 missing ones, in profile order.
- Why points: already in `WhySection.tsx`.
- Contact: +966 11 266 6627, hello@umbrella.sa, https://umbrella.sa

### Copy

English is verbatim from the profile (`pdftotext -f N -l N -layout`). Arabic does not extract correctly: read it from the rendered page. Fix only spacing and stray punctuation.

### Do not change other pages' layout

- `AboutIntroSection`, `WhySection`, `ClientsSection` are also used by `/about`.
- `ServicesTitle`, `ServicesListSection` are also used by `/services`.
- `ContactSection` is also used by `/contact`.
- `StickyNavbar` and `FooterSection` are used by many pages: recolor only.

So build new home components rather than restyling these. Reusing `ContactSection` for the form is fine.

### Remove once nothing imports them

`HeroSection`, `ScrollRevealText`, `StackSection`, `WorkSliderSection`, `ProjectsBento` (with their CSS), the related rules in `styles/hero.css`, and the `.gs-*` rules in `globals.css`. Check with `grep` first.

## Animation

The user asked that everything be animated professionally. That means every home page section and every interactive element. Other pages keep the animations they have.

### System

- Use GSAP and ScrollTrigger (already installed) for reveals and scroll effects, CSS transitions for hover, focus and press. No new dependency.
- Write one shared `useReveal` hook in `src/components/home/`, driven by `data-reveal` attributes. It uses `gsap.context` / `gsap.matchMedia` and reverts on unmount.
- Entrance: 0.8 s, `power3.out`, 32 px rise, 0.08 s stagger (phones: 0.6 s, 20 px). Hover: the existing `--duration-fast` / `--duration-normal` and `--ease-gentle`.
- Entrances play once. Only scroll-linked effects (`scrub`) follow the scroll both ways.

### By section

| Section | Motion |
|---|---|
| Cover | Starts when `LoadingScreen` leaves (give it an `onDone` callback). Logo, then drawing, then title, then buttons. The drawing is revealed part by part; stroke drawing only works if the exported SVG has real strokes. Background squares fade in at random. |
| Under One Umbrella | Umbrella scales in, then turns slowly with scroll. Titles rise from a mask. |
| Index | Center line grows; umbrellas open one after another; hover lifts the umbrella and underlines the label. |
| Year of Water | Background rings drift slowly like water; the mark rises in. |
| Section dividers | Three panels enter in turn, the accent line wipes along its path, the triangle fades in, titles rise from a mask. Slight photo parallax on desktop. |
| Section headers | Thin line grows from the center; both titles fade in. |
| About, Mission | Frame lines and side bars draw, text follows line group by line group, signature wipes in. |
| Services | Icon pops, its underline grows, photo unmasks, column by column. Hover zooms the photo. |
| Weddings | Gold bar grows, stage photo settles from 1.08 to 1, icon rings draw. |
| Why BU | "WHY" cross-fades to "BU" with scroll; six lines draw outward, then their points. |
| Projects | Octagon frames turn and scale into place; hover lifts the frame and deepens the shadow. |
| Clients | Logos appear row by row; hover enlarges slightly. |
| Contact | Vertical lines grow, details stagger in; inputs and button have focus, hover and press states. |
| Back cover, footer | Squares fade in, "PROFILE" tab slides down, footer columns rise. |

### Rules

- Animate only `transform`, `opacity` and `clip-path`. No layout shift.
- No scroll hijacking and no pinned full-screen sequences.
- `prefers-reduced-motion`: no movement or loops, everything visible. The CSS rule in `globals.css` does not stop GSAP, so handle it in `gsap.matchMedia`.
- Content is in the server HTML and visible if JavaScript fails.
- Call `ScrollTrigger.refresh()` after a language switch and after images load. Mirror sideways motion in Arabic.
- Pause looping animations when off screen. No parallax on phones.
- Text must never wait more than about 1 s to be readable after it enters the screen.

## Phase 5: photos

The image library link was removed from the repo copy of the guidelines, because the repo is public. Ask the user for it, or for the extracted folder. It has three folders: `صور الأعمال` (projects), `صور الخدمات` (services), `صور الفواصل` (dividers, one subfolder per section, including two wedding folders and an untitled one; match them to the PDF by eye).

**Faces:** every face blurred in the profile must be blurred on the site, especially children. Drive originals may not be blurred. Never add an unblurred original to the repo.

**Processing:** JPEG quality 80, longest side at most 1920 px, orientation applied, metadata stripped. Divider photos are black and white, except Weddings.

- [ ] Divider sets of 3 for PDF p5, p8, p10, p20, p21, p27, p50 (none are in the repo).
- [ ] Why BU dunes background (p24–25).
- [ ] Service photos that differ from the profile: `design-booth-fabrication-1`, `fabrication-execution-1..3`, `promotion-corporate-events-1`, `setup-onsite-operations-2`.
- [ ] Compare the Weddings and all 22 projects' photos with the profile; replace any that differ (not yet checked one by one).

## Phase 6: verification

Run `npm run lint` before the first change to record the starting state.

- [ ] `npm run build` passes (the build also refreshes `.next`, which held a stale type pointing at the removed `services/[slug]` page).
- [ ] `node scripts/check-content.mjs` passes.
- [ ] `npm run lint` shows nothing new.
- [ ] Screenshots at 375 px and 1440 px, in Arabic and English, compared with the PDF pages.
- [ ] No horizontal page scroll; long Arabic and English titles wrap.
- [ ] Index links land on the right sections.
- [ ] Every row of the animation table works in both languages, stays smooth on a throttled CPU, and is off with reduced motion.
- [ ] `/about`, `/services`, `/projects`, `/contact`, `/quote`, `/career` still look right with the new colors.
