# Business Umbrella Profile 2026 Content Update: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make all website content and images match `BU-Profile-2026.pdf`, in English and Arabic.

**Architecture:** Keep the current design. Content stays where it lives now (`src/data/*.ts` and component-level `en`/`ar` constants). Two new sections are added (Weddings, Why Business Umbrella), and data fields that nothing renders are deleted.

**Tech Stack:** Next.js 16.2.6 (App Router), React 19, CSS Modules. Poppler (installed) and Pillow (installed) for images. No new npm dependencies.

**Spec:** `BU-Profile-2026.pdf` (repo root) plus the decisions below. There is no separate design doc.

## Decisions

**Agreed with the user**
- The profile replaces old content: 9 services, 22 projects. IEC 2022, 2024 and 2026 are separate projects. IEC videos stay.
- Weddings is a section on the Services page.
- Keep "16 years, 500+ events, 15+ countries".
- Spelling: "Brooke House"; project title "Professional Bull Riders"; "Rice Bowl" in its description, as printed.
- Original photos come from the Drive zip `صور بروفايل مظلة الأعمال-20261229T204809Z-1-001.zip`.

**Made in this plan (check these)**
1. The home page slider shows the first 8 projects, not all 22 (each slide costs one screen of scrolling).
2. Project order: dated projects newest first, then the rest in profile order. Most projects have no date.
3. Project taglines and bullet lists, and service taglines, are not shown anywhere on the site, so they are deleted and no new ones are written.
4. Each service card cross-fades its 3 photos and lists its 3 items.
5. The home page Vision text stays (the profile has no vision). Mission is updated to the profile wording.
6. Client logos are replaced by the profile's 48. Old logos not in the profile are removed. Logo tiles become white.
7. The "Year of Water 2027" page is left out. The office address stays (the profile gives only the country).

## Global Constraints

- Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code (`AGENTS.md`).
- English copy is verbatim from the PDF: `pdftotext -f N -l N -layout BU-Profile-2026.pdf -` (N = PDF page). Fix only spacing and stray punctuation.
- Arabic is not extractable. Transcribe it from a render: `pdftoppm -r 110 -f N -l N -png BU-Profile-2026.pdf <scratchpad>/pN`, then proofread against the image.
- Poppler binaries: `%LOCALAPPDATA%\Programs\poppler\poppler-26.09.0\Library\bin`.
- Page numbers in this plan are PDF page numbers (the printed number is different).
- A face that is blurred in the PDF must be blurred on the site. Never publish an unblurred original of it.
- Images: JPEG quality 80, longest side at most 1920px, orientation applied, metadata stripped. Logos: PNG.
- Do not commit or push unless the user asks. Do not commit the PDF or the zip.

## Review Focus

1. Drive originals show faces (including children) that the profile blurs: the site must not show them.
2. The zip is incomplete, split into further parts, or lacks photos for some items: fall back to the PDF image and list what was missing.
3. Long Arabic and English project titles on a 375px screen: they wrap inside the card and are not clipped.
4. Touch devices have no hover: service descriptions and items are still readable.
5. An old shared link to the removed project: it redirects to `/projects`, not a 404.

---

### Task 1: Content check script and image inventory

**Files:**
- Create: `scripts/check-content.mjs`
- Create (scratchpad only): `image-map.csv`, extraction scripts

**Interfaces:**
- Produces: `node scripts/check-content.mjs`, used by every later task. `image-map.csv` with columns `source_file,target_path,needs_blur`.

- [ ] **Step 1: Write the check**

```js
import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const files = readdirSync("src", { recursive: true })
  .filter((f) => /\.tsx?$/.test(f))
  .map((f) => readFileSync(`src/${f}`, "utf8"));

const missing = files
  .flatMap((t) => t.match(/\/(images|videos)\/[^"'`)]+\.\w+/g) ?? [])
  .filter((p) => !p.includes("${") && !existsSync(`public${p}`));
assert.deepEqual([...new Set(missing)], [], "missing assets");

const slugs = (f) => [...readFileSync(f, "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
for (const [file, count] of [["src/data/services.ts", 9], ["src/data/projects.ts", 22]]) {
  assert.equal(slugs(file).length, count, `${file} count`);
  assert.equal(new Set(slugs(file)).size, count, `${file} duplicate slug`);
}
console.log("content ok");
```

- [ ] **Step 2: Run it.** `node scripts/check-content.mjs`. Expected: FAIL, `src/data/services.ts count` (12 is not 9).
- [ ] **Step 3: Confirm the download is finished.** The zip is in `%USERPROFILE%\Downloads`. A `.crdownload` file there means it is still downloading. Also look for further parts (`-002`, `-003`). If unsure, ask the user.
- [ ] **Step 4: Extract** into a new empty scratchpad folder with Python (`python -I`, `zipfile`) so Arabic names survive.
- [ ] **Step 5: Inventory.** Make contact sheets of the zip images and compare them with PDF pages 10-49 and 51-52. Write `image-map.csv` for every target below.
  - `public/images/services/<service-slug>-{1,2,3}.jpg` (pages 11-19, one per item, left to right)
  - `public/images/weddings/{1,2,3,stage}.jpg` (page 21 collage, page 23 stage)
  - `public/images/projects/<project-slug>.jpg`, `-1.jpg`, `-2.jpg` (pages 28-49; more `-N` if the zip has more)
  - `public/images/clients/<client-name>.png` (pages 51-52)
- [ ] **Step 6: Fill gaps from the PDF.** `pdfimages -png -f N -l N`. Apply each image's soft mask if it has one.
- [ ] **Step 7: Report** to the user which targets came from the PDF (lower resolution) and which zip photos need blurring. **Stop for their answer if any face needs blurring.**
- [ ] **Step 8: Optimise and copy** by `image-map.csv`, using Pillow (`ImageOps.exif_transpose`, `thumbnail((1920,1920))`, `quality=80, optimize=True`). Expected: no JPEG over 500 KB.

### Task 2: Services (9 categories)

**Files:**
- Modify: `src/data/services.ts`, `src/components/sections/ServicesListSection.tsx`, `ServicesListSection.module.css`, `src/app/services/page.tsx`

**Interfaces:**
- Consumes: `public/images/services/<slug>-{1,2,3}.jpg`
- Produces:

```ts
export interface ServiceData {
  id: string;            // "01".."09"
  slug: string;
  title: string;    title_ar: string;
  overview: string; overview_ar: string;
  features: string[]; features_ar: string[];   // the 3 items
  images: string[];                            // 3 paths, same order as features
}
```

- [ ] **Step 1: Replace `SERVICES_DATA`.** Titles and items (EN and AR) from the page listed. Overviews are exactly these:

| id / slug / page | overview | overview_ar |
|---|---|---|
| 01 `event-management` p11 | From planning to delivery, we manage exhibitions, conferences and seminars, and coordinate programs, exhibitors and speakers. | من التخطيط حتى التنفيذ، ندير المعارض والمؤتمرات والندوات، وننسق البرامج والعارضين والمتحدثين. |
| 02 `promotion-corporate-events` p12 | Corporate events, meetings and awards, backed by partnership management and promotional campaigns. | فعاليات الشركات واللقاءات والتكريم، مدعومة بإدارة الشراكات والحملات الترويجية. |
| 03 `experiences-occasions` p13 | Weddings, private events, entertainment, and cultural and seasonal celebrations. | حفلات الزفاف والمناسبات الخاصة والعروض الترفيهية والفعاليات الثقافية والموسمية. |
| 04 `experience-identity-design` p14 | We design visitor experiences, creative concepts, visual identities and team-building activities. | نصمم تجربة الزائر والأفكار الإبداعية والهويات البصرية وأنشطة بناء فرق العمل. |
| 05 `design-booth-fabrication` p15 | 2D and 3D design, print and signage, and exhibition booths built and installed. | تصميم ثنائي وثلاثي الأبعاد، ومطبوعات ولوحات، وأجنحة معارض نصنعها ونركبها. |
| 06 `fabrication-execution` p16 | Stages, gates, temporary structures, and technical production with sound, lighting and screens. | مسارح وبوابات وهياكل مؤقتة، وإنتاج تقني بالصوت والإضاءة والشاشات. |
| 07 `setup-onsite-operations` p17 | Logistics, staffing, registration, hospitality and crowd safety on the ground. | الخدمات اللوجستية وفرق العمل والتسجيل والضيافة وسلامة الحشود في الموقع. |
| 08 `documentation-reporting` p18 | Photography, video production and reports that measure performance and impact. | تصوير فوتوغرافي وإنتاج مرئي وتقارير تقيس الأداء والأثر. |
| 09 `promotional-gifts` p19 | Corporate, exhibition and VIP gifts with branded packaging. | هدايا الشركات والمعارض وكبار الشخصيات مع تغليف يحمل علامتكم. |

- [ ] **Step 2: Update the card.** Stack 3 `next/image` layers and cross-fade them with one CSS `@keyframes` (12s cycle, delays 0/4/8s). Under `prefers-reduced-motion`, show only the first. Render `features` as a `<ul>` below the description, revealed with it on hover, and always visible under `@media (hover: none)`.
- [ ] **Step 3: Fix the grid.** Featured tiles become `data-id="01"` and `"06"` (remove `"11"`). Between 481px and 768px the last card spans 2 columns, so no empty cell is left.
- [ ] **Step 4: Update `metadata`** descriptions in `services/page.tsx` to name the new categories.
- [ ] **Step 5: Verify.** `npx tsc --noEmit` passes. In the browser at 1440, 768 and 375px, EN and AR: 9 cards, no grid gaps, no text clipped on any card.

### Task 3: Projects (22)

**Files:**
- Modify: `src/data/projects.ts`, `src/components/sections/WorkSliderSection.tsx`, `next.config.ts`

**Interfaces:**
- Consumes: `public/images/projects/`
- Produces:

```ts
export interface ProjectData {
  id: string; slug: string;
  title: string;    title_ar: string;
  overview: string; overview_ar: string;
  heroImg: string; gallery: string[]; videos?: string[];
}
```

- [ ] **Step 1: Replace `PROJECTS_DATA`** in this order, `id` "01".."22". `overview`/`overview_ar` are the paragraphs on the page.

| # | slug (* = new) | title | title_ar | page |
|---|---|---|---|---|
| 1 | `iec-360` | IEC Tujjar Expo 2026 | معرض تجّار الدولي 2026 | 41 |
| 2 | `riyadh-season-sponsors-ceremony`* | Riyadh Season Sponsors Ceremony – VIA Riyadh | حفل رعاة موسم الرياض – فيا الرياض | 32 |
| 3 | `princess-nourah-graduates-forum`* | Princess Nourah University Graduates Forum 2025 | ملتقى الخريجات بجامعة الأميرة نورة 2025 | 42 |
| 4 | `iec-expo-2024`* | International E-Commerce Expo 2024 | المعرض الدولي للتجارة 2024 | 40 |
| 5 | `iec-expo-2022`* | International E-Commerce Expo 2022 | المعرض الدولي للتجارة 2022 | 39 |
| 6 | `chess-championship` | King Salman World Chess Championships | بطولة كأس الملك سلمان للشطرنج | 28 |
| 7 | `ksu-dentistry-ceremony`* | King Saud University College of Dentistry Ceremony & Research Exhibition | حفل كلية طب الأسنان بجامعة الملك سعود والمعرض البحثي المصاحب | 29 |
| 8 | `hajj-hackathon` | Hajj Hackathon | هاكاثون الحج | 30 |
| 9 | `sap` | SAP | SAP | 31 |
| 10 | `suse-experts-days` | SUSE Expert Days | أيام الخبراء SUSE | 33 |
| 11 | `anime-key` | AnimeKey Expo | أنمي كي إكسبو | 34 |
| 12 | `mada` | Mada | مدى | 35 |
| 13 | `otr-elkalam`* | Otr Elkalam Competition | مسابقة عطر الكلام | 36 |
| 14 | `world-nomad-games` | World Nomad Games | ألعاب وورلد نوماد | 37 |
| 15 | `thiqah`* | THIQAH Company Event | حفل شركة ثقة | 38 |
| 16 | `dental-society-kafd`* | Dental Society Ceremony – KAFD | حفل جمعية طب الأسنان – كافد | 43 |
| 17 | `rice-bull-riding-co` | Professional Bull Riders | محترفو ركوب الثيران | 44 |
| 18 | `founding-day-brooke-house`* | Founding Day Celebration – Brooke House College Riyadh | حفل يوم التأسيس – مدرسة بروك هاوس العالمية | 45 |
| 19 | `italian-super-cup` | Supercoppa Italiana | كأس السوبر الإيطالي | 46 |
| 20 | `camel-club` | Camel Club | نادي الإبل | 47 |
| 21 | `sata-liwan` | Liwan of Translation Ceremony | حفل جمعية ليوان الترجمة | 48 |
| 22 | `riyadh-season` | Riyadh Season | موسم الرياض | 49 |

`iec-360` keeps `videos: ["/videos/B-web.mp4", "/videos/BU-2-web.mp4"]`.

- [ ] **Step 2: Limit the slider** to `const SLIDES = PROJECTS_DATA.slice(0, 8);`.
- [ ] **Step 3: Add the redirect.** Read `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/redirects.md` first. Permanent redirect from `/projects/government-conferences-sponsorships` to `/projects`.
- [ ] **Step 4: Verify.** `node scripts/check-content.mjs` prints `content ok` and `npx tsc --noEmit` passes. `curl -sI` on the old URL returns 308 with `location: /projects`. In the browser at 375px, EN and AR: long titles (#7, #18) wrap without clipping on the slider, the gallery and the detail page.

### Task 4: About, Mission and Why Business Umbrella

**Files:**
- Modify: `src/components/sections/AboutIntroSection.tsx`, `StackSection.tsx`, `src/app/about/page.tsx`
- Create: `src/components/sections/WhySection.tsx`, `WhySection.module.css`

**Interfaces:**
- Produces: `export default function WhySection()`, no props, language from `useLanguage()`.

- [ ] **Step 1:** Replace `TEXT_EN` with the page 7 paragraph and `TEXT_AR` with page 6.
- [ ] **Step 2:** In `StackSection.tsx`, replace only the Mission body (EN and AR) with page 9.
- [ ] **Step 3:** Build `WhySection` with the six points on page 26: Specialized Team, Large-Scale Event Expertise, Professional Execution, End-to-End Solutions, Results That Matter, In-House Production. 3 columns, 2 below 768px, 1 below 480px; colours and type as in `ClientsSection.module.css`. Heading "WHY BUSINESS UMBRELLA" / "لماذا مظلة الأعمال".
- [ ] **Step 4:** Render it on the About page between `AboutIntroSection` and `ClientsSection`.
- [ ] **Step 5: Verify** in the browser, EN and AR: new text shows, six points, no overflow at 375px.

### Task 5: Weddings section

**Files:**
- Create: `src/components/sections/WeddingsSection.tsx`, `WeddingsSection.module.css`
- Modify: `src/app/services/page.tsx`

**Interfaces:**
- Consumes: `public/images/weddings/{1,2,3,stage}.jpg`
- Produces: `export default function WeddingsSection()`, no props.

- [ ] **Step 1:** Heading "Weddings" / "حفلات الزفاف", the page 22 paragraph (EN and AR), the six items on page 23, the stage photo and the 3 collage photos. `<section id="weddings">`, photos via `next/image` with translated `alt`.
- [ ] **Step 2:** Render it after `ServicesListSection`.
- [ ] **Step 3: Verify** at `/services#weddings` in EN and AR at 1440 and 375px.

### Task 6: Client logos

**Files:**
- Modify: `src/components/sections/ClientsSection.tsx`, `ClientsSection.module.css`
- Delete: `public/images/clients/1.png` … `19.png`

- [ ] **Step 1:** Replace `LOGOS` with 48 `{ src, alt }` entries in page 51 then page 52 order. `alt` is the organisation name, read at 200 dpi. Ask the user about any name that cannot be read.
- [ ] **Step 2:** Make `.item` background white, remove `.bright`, `.zoom` and their flags.
- [ ] **Step 3:** Change `animation` duration to 70s (50s on mobile) so speed stays about the same with 48 logos.
- [ ] **Step 4: Verify** on `/about`: every logo is visible and the loop has no jump.

### Task 7: Cleanup and final verification

- [ ] **Step 1:** Delete `public/images/serv*.png`, `grid-*.jpg`, `parallax-*.jpg`, `IEC-360-card.png`, `OIP (6).webp` and unused files in `public/images/projects/`, each only after a search of `src/` shows no reference.
- [ ] **Step 2:** Run `node scripts/check-content.mjs`, `npm run lint`, `npm run build`. Expected: `content ok`, no new lint errors compared with before the change, build succeeds.
- [ ] **Step 3:** Run `npm start` and check `/`, `/about`, `/services`, `/projects`, three project pages and `/sitemap.xml`, in EN and AR, at 1440 and 375px. No console errors, no broken images.
- [ ] **Step 4:** Give the user the Arabic strings to proofread and the list of images that came from the PDF.
