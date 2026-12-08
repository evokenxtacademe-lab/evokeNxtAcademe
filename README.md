# EvokeNxt Academe website

ACCA coaching in Hindi and Urdu. A production React rebuild of the
`EvokeNxt-Academe-Website-Prototype_v3.html` prototype.

**Stack:** React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 (`createBrowserRouter`, lazy routes,
`ScrollRestoration`) · React Hook Form + Zod · Framer Motion · lucide-react · react-helmet-async ·
clsx · ESLint 9 + Prettier 3.

---

## 1. Run it

You need **Node.js 18.18 or newer** (Node 20 or 22 LTS recommended).

```bash
npm install        # download all dependencies
npm run dev        # start the dev server at http://localhost:5173
```

Other scripts:

| Command                | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run build`        | Production build into `dist/`                |
| `npm run preview`      | Serve the production build at localhost:4173 |
| `npm run lint`         | ESLint                                       |
| `npm run format`       | Prettier (also sorts Tailwind classes)       |
| `npm run format:check` | Check formatting without writing             |

## 2. Deploy

The site is a static single-page app. Deep links such as `/courses/FR` need an SPA fallback,
which is already included:

- **Netlify:** `netlify.toml` (build command, `dist` folder, and redirect) and `public/_redirects`.
  Connect the repo or drag the `dist` folder into Netlify.
- **Vercel:** `vercel.json` rewrites every path to `index.html`. Import the project; Vercel detects Vite.

Before launch, set your real domain in `src/data/site.json` → `seo.siteUrl` (used for canonical
and Open Graph URLs).

## 3. Edit the content (no code needed)

**All copy and data live in `src/data/*.json`.** Components never hard-code text, so editing a
JSON file and saving is enough; the dev server reloads instantly.

| File                | What it controls                                                                                                                 |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `site.json`         | Brand, SEO defaults, header/drawer/footer links, contact, socials, ticker strip, final CTA, 404 text                             |
| `hero.json`         | Hero headline, subtext, mode pills, CTAs, stats (animated counters), phone mockup                                                |
| `locations.json`    | Location cards (open now / opening soon / online), "Tell us where you live" picker, centres, sample batches for the batch finder |
| `about.json`        | "What is EvokeNxt Academe?" and the About page                                                                                   |
| `quiz.json`         | The two-question recommender: questions, options and the result text for each option                                             |
| `journey.json`      | Knowledge → Skills → Professional → ACCA member roadmap                                                                          |
| `modes.json`        | Live online / Recorded / Offline centres, the comparison table, pricing note                                                     |
| `schedule.json`     | Sample week, and demo-slot times + country offsets for the booking form                                                          |
| `papers.json`       | Levels and every ACCA paper (code, name, description, topics, exam type)                                                         |
| `careers.json`      | "Where this qualification can take you" roles                                                                                    |
| `steps.json`        | The 4 "How it works" steps                                                                                                       |
| `booking.json`      | Booking form labels, options, error messages, success screen, WhatsApp message template                                          |
| `gallery.json`      | "Real classes. Real students." section and **all photo / video slots**                                                           |
| `testimonials.json` | Trust badges, and student testimonials (section hidden while `items` is empty)                                                   |
| `faq.json`          | FAQ questions and answers (also output as FAQ structured data on `/faq`)                                                         |

### Adding real photos and the video

Every image spot shows a labelled placeholder until you give it a file, exactly like the
prototype's `MEDIA` object.

1. Put the files in `public/media/` (e.g. `public/media/mira-road.jpg`).
2. In `src/data/gallery.json`, set the `src` of the matching key:

```json
"mira": { "src": "/media/mira-road.jpg", "label": "Mira Road classroom", "hint": "..." },
"video": { "src": "/media/walkthrough.mp4", "poster": "/media/walkthrough.jpg", "type": "video", ... },
"hero": { "src": "/media/hero.jpg", ... }
```

Keys: `hero` (optional hero background), `hero1`–`hero3`, `mira`, `colaba`, `online`, `video`,
`classroom`, `faculty`, `students`, `mocktest`. Use compressed JPG/WebP (under ~200 KB each) to keep
Lighthouse scores high.

### Adding testimonials

Add objects to `items` in `testimonials.json`. Use real students only:

```json
{
  "name": "Ayesha K.",
  "role": "Cleared FR, Mumbai",
  "quote": "The Urdu explanations made consolidation click."
}
```

### Adding or editing a paper

Edit `papers.json`. Each paper's `code` becomes its URL (`/courses/FR`), and `level` must match a
level `id` (`knowledge`, `skills`, `professional`). Unknown codes show the 404 page.

## 4. Routes

| Path             | Page                                                   |
| ---------------- | ------------------------------------------------------ |
| `/`              | Home: every prototype section, in order                |
| `/courses`       | All papers by level, filter chips (`?level=skills`)    |
| `/courses/:code` | Paper detail (404 if the code does not exist)          |
| `/learn`         | Study modes and comparison table, sample week          |
| `/locations`     | Centres, "Tell us where you live" picker, batch finder |
| `/about`         | About, roadmap, careers, steps                         |
| `/faq`           | All questions                                          |
| `/book`          | Demo booking form                                      |
| `*`              | Not found                                              |

In-page anchors (`/#where`, `/#courses`, `/#book`, `/#faq` …) work from any route: the app
navigates home and then scrolls to the section (`src/hooks/useHashScroll.js`).

## 5. How things work

- **Data layer:** `src/lib/data.js` exposes `getPapers()`, `getPaperByCode()`, `getPapersByLevel()`,
  `getLocations()`, `getBatches()`, `getMedia()` and so on. Components only call these functions,
  so the JSON can later be replaced by an API by changing this one file.
- **Booking form** (`src/components/sections/BookingForm.jsx`): country / day / time chips convert
  India slot times into the visitor's local time (ported from the prototype). Name, phone, level and
  mode are validated with Zod (`src/lib/bookingSchema.js`); the phone must be a 10-digit Indian
  mobile starting 6–9 (a `+91`, `91` or `0` prefix and spaces are accepted). Submitting saves the
  request to `localStorage` (`evokenxt:demo-bookings`) and shows a success summary with a WhatsApp
  confirm button. No data is sent to any server.
- **Pre-filling:** "Book" buttons on location cards, the region picker, the batch finder and the
  quiz result pre-select the form's mode or level (`src/hooks/BookingPrefill.jsx`).
- **Animations:** Framer Motion scroll reveals, staggered lists, hero entrance, animated stat
  counters, floating mockup badges, ticker strip, animated accordions and drawer. All motion is
  turned off when the visitor's OS has "reduce motion" on (`MotionConfig reducedMotion="user"` plus
  a CSS fallback).
- **Accessibility:** semantic landmarks, skip link, `aria-pressed` toggles, `aria-expanded`
  accordions and menu (Escape closes it), labelled form fields with `aria-invalid` and inline
  errors, visible gold focus ring.
- **SEO:** per-page `<title>`, description, canonical and Open Graph tags via react-helmet-async.

## 6. Project structure

```
src/
  assets/                 static assets imported by code
  components/
    layout/               Header (with mobile drawer), Footer, Dock (mobile action bar)
    sections/             Home sections and reusable blocks (Hero, PathFinder, BookingForm …)
    ui/                   Button, Card, Section, SectionHeading, Badge, Accordion, Reveal, MediaSlot, Seo …
  data/                   all content as JSON
  hooks/                  useHashScroll, useCountUp, BookingPrefill context
  layouts/                RootLayout (header, footer, scroll restoration)
  lib/                    data layer, booking schema, time helpers, storage, utils
  pages/                  route components (lazy-loaded)
  router.jsx              route table
```

## 7. Design tokens

Defined in `tailwind.config.js`: `ink #08241F`, `deep #0D3A30`, `deeper #082B24`, `mint #5CC593`,
`mint-soft #E7F6EE`, `gold #E9B949`, `paper #F8FBF9`, `line #D6E7DF`, `muted #4A665D`. Fonts:
Bricolage Grotesque (display) and Figtree (body) from Google Fonts. Layout breakpoint `md` = 860px,
matching the prototype.

One deliberate change from the prototype: the WhatsApp green is slightly darker (`#13843F` instead
of `#1FAF5A`) so white button text passes WCAG AA contrast.

## 8. Before launch

Figures (500+ students, 10+ faculty), batch timings, centre details and paper summaries come from
the prototype or are samples; confirm them in the JSON files. The prototype credit line is in
`site.json` → `footer.made`.
