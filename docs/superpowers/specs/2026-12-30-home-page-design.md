# Home page: about, services, all projects, contact

## Intent
Visitors see who the company is, what it does, its work and how to reach it from the home page.

## Home page order
1. Hero, "one umbrella" text
2. About intro
3. Vision & Mission (no "Learn More About Us" button here)
4. Why Business Umbrella
5. Services grid, 10 cards
6. Project slider (first 8), then grid (other 14)
7. Client logos
8. Contact section (without the "Get in Touch" banner)
9. Footer

About, Services and Contact pages stay, as do the menu links.

## Weddings
- A 10th service card, full width, two rotating landscape photos (`public/images/weddings`), a short version of the current text and three bullets.
- "Weddings & Private Events" in Experiences & Occasions becomes "Private Events" (Arabic too).
- The standalone Weddings section is removed. The rest of its text and the fourth photo leave the page.

## Projects
- IEC 2026, 2024, 2022 move to positions 1, 8, 15. The other 19 keep their order. Applies everywhere the list is used.
- Home grid: Services style (tight gaps, two 2x2 tiles, one double-width, hover zoom, dark fade, green line), no empty cells on desktop. Each tile: one photo, title, link to the project.
- The Projects page keeps its current design.

## Constraints
- Reuse the existing sections; English and Arabic both work.
- One `h1` on the home page: section titles added there are `h2`.
- `scripts/check-content.mjs` expects 9 services; update to 10.

## Approaches
- Home content: full sections (picked) or short previews with "see more" links (needs new sections).
- Projects: all 22 in the slider (about 23 screens of scrolling), grid only, or slider plus grid (picked: keeps the slider, shows everything).
- Weddings: 10th card (picked) or merged into Experiences & Occasions (less visible).

## Left to the builder
Tablet and phone tile spans, and section headings and spacing on the home page.

## Contact form
Today it shows "Message sent" but sends nothing. Submit now opens the visitor's email app with a message to hello@umbrella.sa containing the form fields (`mailto:`, URL-encoded). The on-page text says the email app was opened and they still need to press send; it no longer claims the message was sent. Applies to the Contact page too. A link over 2000 characters is not opened; the form asks to shorten the message or email directly. Known limit: does nothing without a configured email app, so the address stays visible.
