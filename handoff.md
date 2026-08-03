# Arthakram website handoff

## What this is

A single-page Vite + React site for **Arthakram**, the Product & Consulting Club
at Rishihood University.

```
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # -> dist/
npm run preview
```

## Where the content came from

Everything on the page is traceable to one of three sources. Nothing was
invented — no outcomes, metrics, client names, dates or bios.

| Source | Used for |
| --- | --- |
| `Arthakram Brochure 2026.pdf` (12 pp, image-only) | core copy, client engagements, metrics, three guest lecturers, testimonials, team names and roles, competition photography |
| `../Arthakram-Brand-Guidelines.pdf` (10 pp, live text + live vector logo) | palette, type rules, contrast table, visual-language devices, logo artwork |
| GitHub API + each repo's README and `screenshots/` | the Products section: every description, language, status, link and screenshot |
| `medium.com/@rishavdewan10` | the five long-form breakdowns — titles, dates and URLs read off the profile |
| `in.linkedin.com/company/arthakram` | the four field notes, and the club's own tagline |
| Public reporting / Wikipedia | V. V. Lakshminarayana's role and Satyam history; Ankit Goswami's Expedia role |
| Supplied directly by the club | the two hero/gallery photographs, three social URLs, "10+ products shipped", three team LinkedIn URLs, Neelanshu Karn's photograph, Sahil Agarwal's title, the LXOS campus-wide rollout and COO endorsement |

The brochure is image-based, so each page was rendered and read individually.
`src/data.js` is the single content file; every non-obvious value carries a
comment naming its page and any source conflict.

### Source conflicts, resolved and recorded

- Brochure prints **"Rishav Diwan"**; the club's own email address and LinkedIn
  handle both read **"Dewan"**. Using *Dewan*.
- The client's logo artwork reads **RENEWLIUM**; the brochure body text spells it
  **"Renewelium"**. Using the company's own mark, *Renewlium*.
- Mentor is **"Aaraksh Venkataraman"** in the p4 heading and
  "Arakesh"/"Aarakesh" in the body of the same page. Using the heading.
- One mark in the p6 breakdown grid (lime-green on black) **could not be
  identified**. It ships unlabelled with generic alt text rather than a guessed
  brand name — `BREAKDOWNS` has `name: null` for it in `src/data.js`. **Please
  identify it or remove it.**

## Brand implementation

Palette is measured from the guidelines, not eyeballed. The previous draft of
this site used a blue palette that was **not** the Arthakram brand; that is gone.

| Role | Value | Share of surface |
| --- | --- | --- |
| Paper | `#FFF3ED` | 48% — the canvas, and deliberately not `#FFFFFF` |
| Ember | `#FC6912` | rationed, ~22% |
| Graphite | `#443D39` | body copy |
| Ink | `#000000` | headlines and the wordmark |

Support: Quill `#FC6E1A` (logo only), Sunrise `#FF9557`, Blush `#FFE6D8`,
Peach `#FFD4BA`. Gradient is `180deg #FC6F1C → #FF9557`, top to bottom only.
`#D9D9D9` is a placeholder grey from the source design tool and does not appear.

### Contrast rules are enforced in CSS, not left to judgement

The guidelines flag that the brochure itself sets white text on Ember, which
scores **2.93 and fails**. This site never does that. Encoded in `styles.css`:

- Every Ember surface carries **Ink** text (7.17, AAA).
- Ember is used for fills, rules and headline accents only — never running text
  (Ember on Paper is 2.69).
- The closer section is a full Ember band with Ink type for this reason, and
  the hero's orange arc is kept off the left column so the Graphite lede never
  sits on orange (3.63, large-text only).

### Typography

The guidelines could not recover the typeface — all text was outlined before
export — but narrowed it by letterform analysis to a geometric-humanist sans
with a double-storey `a`, single-storey `g` with an open hooked tail and a tall
x-height: **Figtree, Hanken Grotesk, Mulish or Nunito Sans**, explicitly ruling
out Poppins and Montserrat.

**Figtree** is used. If someone opens the original Canva file and reads the real
name off the text panel, change `--sans` in `src/styles.css` — one line.

Scale follows the spec: headings bold with negative tracking, body regular with
none, eyebrows uppercase at `0.19em` in Ember, body measure capped at 65ch.

### Logo

`public/brand/*.svg` was **extracted as live vector** from page 3 of the
guidelines PDF (bezier path operators, traced not rasterised). The lockup
measures exactly **1.708:1**, matching the specified ratio, and the quill is
exactly `#FC6E1A`. Four files: lockup, lockup-light, mark, mark-light. The
feather alone is the favicon, per the brand kit. On Ember the kit specifies the
solid-white mark, which is what the closer uses.

### Visual-language devices

All from the guidelines' visual-language page, implemented as CSS utilities:
cropped arc (`.arc`), counter-arc (`.counter-arc`, always unfilled), pill badge
(`.badge`, Ember + Ink), marker highlight (`.mark`, Peach block + thin Ember
underline, headlines only), soft card (`.soft-card` / `.hero__card`, white panel
with a Blush footer strip), oversized Peach quote glyph.

## Page structure

`src/App.jsx` composes: Nav → Hero → featured testimonial → stats band →
positioning → client work → **products** → **writing** → breakdown wall →
competitions → mentors → testimonials → team → partner/join → closer → footer.

**Products** leads with LXOS (the one going campus-wide) as a full-width card
with its real dashboard screenshot, a three-shot strip, and a builder credit for
Neelanshu Karn, who owns the repository. ARTH and GitRescue follow in a grid.
LeadLine and Voca are intentionally excluded from the public product list.
**Writing** shows the five Medium breakdowns as cards and the
LinkedIn field notes as a compact list.

| File | Responsibility |
| --- | --- |
| `src/data.js` | all content, with provenance comments |
| `src/App.jsx` | page composition and section components |
| `src/components/Hero.jsx` | hero, co-brand, social row |
| `src/components/Nav.jsx` | fixed nav, scroll state, active section |
| `src/components/Marquee.jsx` | breakdown logo wall |
| `src/components/Bits.jsx` | Reveal, Stagger, Stat, Pic, social + brand icons |
| `src/hooks.js` | reveal, count-up, scroll state, arc parallax |
| `src/styles.css` | design system |

## Assets

Extracted from the PDFs with poppler + ImageMagick, then sized to actual
display dimensions. `public/` is ~7 MB total; photographs are lazy-loaded.

- `public/team/` — 10 member cutouts. Each photo-to-name mapping was verified
  against the printed label under that person's card on brochure p10. All are
  padded to a uniform 4:5 canvas so the grid renders at one consistent scale.
- `public/people/` — 3 guest lecturers (p4) and 3 university leaders (p7).
- `public/logos/` — the 25 breakdown marks, cropped from the brochure's own 5×5
  grid **in reading order**, so every label matches its mark. Plus the three
  client logos and the Rishihood mark.
- `public/gallery/` — 13 competition and event photographs.
- `public/work/` — client engagement photography and the hero group shot.

Alpha cutouts and the logo wall are served as **WebP only**; the PNG fallbacks
were 5 MB that no current browser ever fetched. Photographs keep a JPG fallback.

## Motion

Scroll reveals via IntersectionObserver with stagger, hero lines rising out of
clipping masks after `document.fonts.ready`, count-up stats, a two-row logo
marquee that pauses on hover and focus, arc parallax on scroll, and card hover
lifts. `prefers-reduced-motion: reduce` disables all of it — required by the
brand kit.

## Verified

- `npm run build` clean, no console errors.
- No horizontal overflow and no failed images at 1440, 1280, 1024, 768, 390 and
  360 px wide, checked with a scripted layout audit after a full-page scroll.
- Keyboard focus is visible on every interactive element; the logo wall and
  gallery captions are reachable by tab.

## Copy voice

Confident and specific, not boastful. Deliberate choices:

- The page leads with **products shipped and client work**, not competition
  wins. Competition results are real and stay on the page, but they are the last
  two cells of the stats band, and the competitions section is framed as
  pressure-testing rather than trophy-collecting.
- Avoid unless a case study proves it: innovation, disruption, cutting-edge,
  transformation, next-generation, world-class, leading, 10x.

## Still open

1. **Identify the unlabelled mark** in the breakdown grid, or drop it.
3. **The typeface** — read the real name off the original Canva/Figma file.
4. **LeadLine and Voca** are intentionally excluded from the public product
   list. Do not restore either without explicit approval.
5. **Products shipped** says 10+ but only five are on the page. Send the rest.
6. **Confirm Sahil Agarwal's title.** Recorded as "AI Architect" from the club,
   because LinkedIn blocks automated fetching. He is a **different person** from
   Sahil Aggarwal, CEO of Rishihood University, who appears in testimonials.
7. **Confirm the LXOS rollout and endorsement wording.** The present wording
   names Sandeep and Soumya Aggarwal because it was supplied directly by the
   club. Confirm Sandeep's full name and title before a public launch.
4. **Individual member achievements.** The club asked for these to be credited to
   the club. Only three LinkedIn URLs were supplied (Rishav, Pihu, Aryu) and
   LinkedIn blocks automated fetching, so nothing was taken from those profiles.
   Send approved one-line bios or achievement lines and the remaining seven
   URLs. Three names supplied earlier — Neelanshu Karn, Puneet Kathuria, Aadi
   Kalra — are **not** in the brochure's core-team page and are not on the site;
   confirm whether they should be.
5. **Print colour** — everything here is RGB. Ember sits at 93% saturation, past
   what process inks reach. Get a Pantone match before printing anything.
6. **Doodle licensing** — the lightbulb, rocket, skyline and coffee-cup drawings
   in the brochure are raster images, not owned vectors. They are **not** used on
   this site. Confirm the licence before using them externally.
7. Not deployed. No hosting or domain configured.

## Guardrails

- Keep components small and content data-driven in `src/data.js`.
- Do not add outcomes, metrics, partnerships or bios without a source.
- Do not put white text on Ember, or Ember text on Paper.
- Respect `prefers-reduced-motion`.
- No stock photography, fake logos or AI-generated gradient filler.
- Third-party logos identify products the club has studied; the page says so
  next to the wall. Do not imply endorsement or a client relationship.
