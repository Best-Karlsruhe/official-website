# BEST Karlsruhe website: design spec

Snapshot of the design as currently implemented (Dec 2026). Source of truth for values is the code; file references are given per section.

## 1. Principles

- **Friendly, light, student-run.** Light surfaces, large rounded shapes, big confident type, real group photos.
- **Photos and the logo carry the brand**, color is used sparingly (one teal family plus a blue accent).
- **Bilingual first.** Every page exists under `/de` and `/en`; German is the default. All copy lives in `lib/i18n.ts`, event content is bilingual per event.
- **Mobile first.** Nothing may overflow horizontally at 360 px; the site is mostly viewed from phones (WhatsApp/Instagram links).
- **Minimal.** No animations beyond hover states and the mobile menu, no custom fonts, no third-party scripts.

## 2. Brand assets

| Asset | File | Use |
|---|---|---|
| Logo, Turkish blue `#1b7a99` | `public/best_ka_logo.svg` | on light backgrounds: hero, footer (the navbar shows text only) |
| Logo, white | `public/best_ka_logo_white.svg` | on dark/colored backgrounds: green banner, event-card gradient |
| Photos | `public/photos/*.webp` (about 1200–1600 px wide, not in the repo until everyone pictured has agreed) | home gallery, later event images |

Rules: the logo reads "BEST Karlsruhe" (no "OG"/"Observer Group" anywhere). Never recolor or stretch it; keep clear space of at least the height of the "K". Minimum height 28 px (navbar).

## 3. Color

Theme: daisyUI custom theme `best` (`app/globals.css`), light only.

| Token | Value | Use |
|---|---|---|
| `primary` | `#007a6c` (dark turquoise) | main buttons, stats numbers, accents, banner background |
| `primary-content` | `#f2fffc` | text on primary |
| `secondary` | `#1b7a99` (Turkish blue) | logo color, gradient end |
| `accent` | `#009682` | gradient midpoint |
| `base-100` | `oklch(98% 0 0)` | page background |
| `base-300` | `oklch(95% 0 0)` | cards, navbar, footer |
| `base-content` | `oklch(21% 0.006 285.885)` | body text |
| `neutral` | `oklch(27% …)` | type badges |

Signature gradients:
- **Hero:** `257deg`, pale turquoise (`hsla(170,50%,92%,.5)`) to teal (`rgba(0,150,130,.28)`) to blue (`rgba(27,122,153,.30)`) to dark teal; low opacity so it reads as a tint.
- **Event card (no photo):** `to-br`, `#006b5e` to `#009682` to `#1b7a99`.

Secondary text uses `opacity-70/80` instead of extra gray tokens. Keep contrast of body text at WCAG AA or better; white text only on `primary` or the card gradient.

## 4. Typography

- System sans-serif stack (Tailwind default, no webfont). The logo itself uses Poppins.
- Scale (Tailwind): hero tagline `text-2xl` (`2xl:text-4xl`); section titles `text-3xl sm:text-4xl font-bold`; page titles `text-5xl+ font-extrabold`; featured event title `text-4xl lg:text-5xl font-extrabold`; body `text-base`; meta `text-sm`.
- Eyebrow labels (e.g. "Als Nächstes"): `text-sm font-bold uppercase tracking-widest text-primary`.
- Headings are tight (`leading-tight tracking-tight` on big titles).

## 5. Shape, spacing, elevation

- **Radius:** everything is very round. `--radius-box/field/selector: 2rem`; navbar `rounded-4xl`; buttons and inputs are pill-shaped.
- **Border:** 2 px (daisyUI default), mostly unused; separation comes from background tone and soft shadow (`shadow-sm`, `hover:shadow-lg` on cards).
- **Page gutters:** `px-5` on mobile, `px-10` from `sm`. Content max width `150ch`, centered.
- **Vertical rhythm:** sections separated by `mt-16` (mobile) / `mt-24` (`sm+`). Card grids `gap-4` to `gap-6`.

## 6. Layout and components

### Navbar (`lib/NavBar.tsx`)
- Floating pill, fixed. **Mobile:** full width minus 12 px margins (`inset-x-3`), hamburger left, logo, language switch + "Kontakt" button right. **Desktop (lg+):** centered, content-width pill with logo, links (Start, Über BEST, Events), language switch, "Kontakt" primary button.
- Mobile menu expands inside the pill; closes on navigation and outside click.
- Language switch shows the *other* language (`EN` / `DE`) and keeps the current path.

### Hero (`app/[lang]/page.tsx`)
- Full viewport height (`100dvh`), turquoise gradient, left-aligned stack: big blue logo (is the `h1`), tagline, two buttons ("Unsere Events" primary, "Was ist BEST?" neutral), `gap-8`.
- Logo widths: `w-72` / `sm:w-96` / `lg:w-[34rem]` / `2xl:w-[40rem]`.

### Stats and pillars
- Three stats in a 3-column grid (29 countries, 79 universities, 3300+ students): big primary-colored numbers (`text-4xl` to `md:text-7xl`), small labels.
- Three pillar cards (Travel & Learn, Tech & Competitions, Career & Network): `card bg-base-300 shadow-sm`, stack on mobile, 3 columns from `md`.

### Photo gallery
- Grid `grid-cols-2 md:grid-cols-4`, `auto-rows-[12rem]`, `gap-4`. Layout: one large 2×2 group photo, two single event photos, one 2-wide wide photo. Images are `object-cover`, rounded like cards.
- Component `lib/Photo.tsx` falls back to a labelled gray placeholder when no `src` is given.

### Banner ("Komm vorbei!")
- Full-width rounded box on `primary`, white logo at top-left (`w-28`), title, one sentence, white "Aktuelle Events" button that links to the events page. Row layout from `md`, stacked below.

### Events page (`app/[lang]/events/page.tsx`)
- "Kommende Events" (and "Vergangene Events" at reduced opacity if any). First upcoming event is **featured**: full-width, two columns on `lg` (visual left, details right). Others in a card grid.
- **Card visual:** event photo, or the teal-blue gradient with the white logo bottom-right. Overlays: date badge top-left (white rounded box, day number + month in primary), type badge top-right (`badge-neutral`: Event / Social / Workshop).
- **Card body:** eyebrow (featured only), title, clock + date/time row, pin + location row (location text becomes a link with ↗ when a Google Maps link is set, opens in a new tab), description, "Anmelden" primary button only if a signup link exists.
- Hover: shadow lifts.
- Empty state: friendly text, no illustrations.

### About (`best`) and Contact (`contact`)
- About: two-column text/photo on `md+`, single column on mobile; uses the Photo component.
- Contact: email (`karlsruhe@best.eu.org`), Instagram `@best_karlsruhe`, WhatsApp hint (the invite link is deliberately not public).

### Footer (`lib/Footer.tsx`)
- `bg-base-300`, blue logo plus "Board of European Students of Technology" on the left; wrapping link list (Über BEST, Events, Kontakt, email, Instagram) on the right. Stacks on mobile.

### Admin (`/de/admin`, `/en/admin`; not linked, `noindex`, disallowed in robots)
- Login (shared password), add-event form, per-event cards with Announcement / Edit / Delete.
- Form fields: title, description, location (DE and EN each), Google Maps link, date/time, type, signup link, draft checkbox. One language filled in is copied to the other.
- Announcements: WhatsApp text (German, divider, English), Instagram caption (English, hashtags), 1080-px Instagram card image (`/api/card/[slug]`), each with a copy/download button.
- Functional UI only; uses the same daisyUI components and theme.

## 7. Content and tone

- Informal "du" in German, simple English. Short sentences, no corporate speak.
- Name usage: "BEST Karlsruhe" (short), "Board of European Students of Technology" once for explanation.
- Tagline: "Wir verbinden KIT-Studierende mit Europa, Technik und untereinander." / "Connecting KIT students with Europe, tech and each other."
- Dates formatted per locale ("Freitag, 18. Dezember, 19:00 Uhr" / "Friday 18 December, 7:00 pm").
- Announcement templates add a short intro per event type (default / social / workshop) and end with a pointer to the website, no "more info" link per event.

## 8. Responsiveness

| Breakpoint | Changes |
|---|---|
| < 640 px | gutters 20 px, hamburger navbar, stats in small type, photo grid 2 columns |
| `sm` 640 px | gutters 40 px, larger logo/type |
| `md` 768 px | pillars in 3 columns, photo grid 4 columns, banner as a row |
| `lg` 1024 px | centered pill navbar, featured event as two columns, event grid multi-column |
| `2xl` | larger hero type and logo |

Verified: no horizontal overflow at 360, 390 and 430 px.

## 9. Accessibility and SEO

- `lang` attribute per locale, `hrefLang` on the language switch, descriptive `alt` on photos and logo (decorative copies of the logo use empty alt).
- Buttons and links have visible hover/focus states from daisyUI; touch targets at least 40 px high.
- `sitemap.xml`, `robots.txt`, `metadataBase` set to `https://best-karlsruhe.de`.

## 10. Known gaps / ideas

- Real photos for the about page and per-event images; permission of everyone pictured is still to be confirmed.
- No persistent "Mitmachen" call to action in the navbar and no meeting time/place on the contact page yet.
- Logo symbol comes from a 233-px raster; a vector version from BEST would sharpen the hero.
- Optional: dark mode (theme is light only), webfont (Poppins) to match the logo.
