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
| Club president's WhatsApp update, Aug 2026 | the two active mandates (Fresheria, SeeTemples) and the client wall |
| Each client organisation's own domain, plus Wikimedia Commons for two state emblems | the client logos |
| `Arthakram Brochure 2026.pdf` (12 pp, image-only) | core copy, client engagements, metrics, three guest lecturers, testimonials, team names and roles, competition photography |
| `../Arthakram-Brand-Guidelines.pdf` (10 pp, live text + live vector logo) | palette, type rules, contrast table, visual-language devices, logo artwork |
| GitHub API + each repo's README and `screenshots/` | the Products section: every description, language, status, link and screenshot |
| `medium.com/@rishavdewan10` | the five long-form breakdowns — titles, dates and URLs read off the profile |
| `in.linkedin.com/company/arthakram` | the four field notes, and the club's own tagline |
| Public reporting / Wikipedia | V. V. Lakshminarayana's role and Satyam history; Ankit Goswami's Expedia role |
| Supplied directly by the club | the two hero/gallery photographs, three social URLs, **all six stats-band figures** (restated August 2026, superseding the brochure's p6 counts), three team LinkedIn URLs, Neelanshu Karn's photograph, Sahil Agarwal's title, the LXOS campus-wide rollout and COO endorsement |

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
positioning → client work → **products** → **blogs** → breakdown wall →
competition wins → mentors → testimonials → team → partner/join → closer →
footer.

**Client work** runs three photographed case studies, then the two mandates in
delivery as compact cards, then a wall of the organisations members have worked
with. The wall is not its own section, by request — it is proof attached to the
work.

**Positioning / the ideal learner** is a two-column block. The card carries two
member photographs side by side in square frames, then the wants as three
one-line conditions with the "If you…" clause in bold, then the kicker. The
brochure's fourth want ("build a portfolio that makes you unforgettable") is
dropped on purpose — it is an outcome, not something you would want to do. The
grid is `align-items: center`, because the card is much taller than the copy
beside it and the default `stretch` left a column of dead Paper under the
capability chips.

**Products** leads with LXOS as a full flagship block: an Ember headline panel
(dashboard screenshot, three-shot strip, endorsements, builder credit for
Neelanshu Karn, who owns the repository) and then, on Paper below it, the nine
modules that ship in it and the four-role permission matrix — both read off the
repository's README. **ARTH and CompeteIQ** follow in a grid. LeadLine and Voca
are intentionally excluded from the public product list.

Products that name a builder carry the credit as a chip: photograph, name, what
they built, and the LinkedIn mark, because the link goes to LinkedIn. LXOS
credits Neelanshu Karn, ARTH credits Rishav Dewan. CompeteIQ names nobody, as
nothing published says who built it beyond "Rishihood Innovation Club".

The products grid is `align-items: start`. That is load-bearing: each card holds
a build-notes `<details>`, and under the default `stretch`, opening one card's
notes grew the row and its neighbour stretched to match — which, because the
card foot is pushed down with `margin-top: auto`, landed as a block of white
above that foot. Its tracks are `minmax(0, 1fr)` rather than `1fr` for the same
class of reason: a bare `1fr` takes its floor from the card's min-content, and a
long product name beside a long category badge scrolled the page sideways.

**Build notes** hang off every product as a collapsed `<details>` panel: stack,
shape, decisions taken, what is still open. Sources are each repository's own
README, architecture block and CI config — `karn-cyber/LXOS`,
`rish106-hub/ARTH`. Nothing in a build note is inferred. **CompeteIQ has no
public repository**, so its note is read off the live product's own copy plus the
framework its deployment reports in response headers (`server: Vercel`,
`x-nextjs-prerender`), and it carries no tests or delivery line because there is
nothing published to read one off.

**Blogs** (formerly "Writing") shows cards for the pieces marked `card: true` —
the five Medium breakdowns plus the strongest LinkedIn field note — and the rest
as a vertical list. Above them are **filters on two axes**: type (breakdown /
field note) and category (the sector). Each axis counts against the other axis's
current selection, and a chip that would return nothing is disabled rather than
hidden, so the row does not reflow and an empty result is unreachable by
clicking. Both chip rows are derived from `BLOGS`, so adding a piece with a new
category adds its chip.

**Mentors** is an editorial roster: one numbered row each, a single portrait
size, the organisation's own mark beside the role, the subject taught, and a
profile link where one exists. Guest lecturers and standing mentors are labelled
separately because the sources distinguish them; nothing ranks one mentor above
another. The organisation mark sits on a white 4rem × 3rem plate — wider than
tall, because most of these marks are wordmarks. It was a 2.35rem square chip,
which left a government emblem and a school crest about 28px to work in and
turned both to mud. The plate is pure white rather than tinted Paper because two
of those files carry a baked white background that a tinted plate would show as
a rectangle.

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
- `public/people/` — 3 guest lecturers (p4), 3 university leaders (p7), 3 standing
  mentors and `rishav-dewan-portrait.*` for the ARTH builder credit (supplied
  23 Jun 2026, cropped square on the face).
  `ankit-goswami.*` is a **second** photograph, supplied 4 Aug 2026 and cropped
  1:1 head-and-shoulders. The first one was framed so tight that the square tile
  cut his chin, and it could not be fixed by cropping — there were no pixels
  above his hair or below his beard to crop to.
- `public/logos/` — the 25 breakdown marks, cropped from the brochure's own 5×5
  grid **in reading order**, so every label matches its mark. Plus the client
  logos, the mentor organisation marks and the Rishihood mark.
- `public/logos/mentor-*.{png,webp}` — the organisation marks in the mentor
  roster. BCG's and Sherwood's shipped with a white background baked in and are
  now knocked out to alpha and trimmed; Apollo MedSkills' had its "Leading the
  Skilling Revolution" tagline cropped off, since at plate size the tagline was
  illegible and stole height from the mark. `mentor-sahil.png` is **deleted**: it
  was the IIT Indore emblem sitting under the label "AI Architect", i.e. an
  institution's crest standing in for a job title.
- `public/gallery/` — 13 competition and event photographs.
- `public/products/competeiq-shot.*` — the CompeteIQ landing page, captured
  headless at 1440×900 and clipped to the hero, then padded to 16:9 in the page's
  own background colour so the frame does not cut through the next section's
  heading.
- `public/work/` — client engagement photography, the hero group shot, and
  `ideal-learner.*` plus `ideal-learner-male.*`, both supplied by the club and
  cropped to 4:5 with headroom. The learner card frames them square, so the crop
  comes off the bottom of each and both faces stay whole.
- `public/logos/client-*.{png,webp}` — client marks, trimmed and normalised to
  112px tall. Most come from that organisation's own domain. Exceptions:
  Lakshadweep is from the brochure; the Punjab seal and the ISRO emblem are the
  published emblems on Wikimedia Commons; ALLEN Digital's is from its theorg.com
  company profile and Velectron Labs' from the Telangana RICH programme page,
  since neither company has a reachable site of its own.

Alpha cutouts and the logo wall are served as **WebP only**; the PNG fallbacks
were 5 MB that no current browser ever fetched. Photographs keep a JPG fallback.

## Motion

Scroll reveals via IntersectionObserver with stagger, hero lines rising out of
clipping masks after `document.fonts.ready`, count-up stats, a two-row logo
marquee that pauses on hover and focus, arc parallax on scroll, and card hover
lifts. `prefers-reduced-motion: reduce` disables all of it — required by the
brand kit.

## Section rhythm

`--section-y` is applied to both edges of every section, so it is **half** the
gap between two of them. It was `clamp(3.25rem, 6vw, 5.75rem)`, which put 184px
between two sections and read as the page having stopped; it is now
`clamp(2.25rem, 3.6vw, 3.5rem)`, or 104px at desktop width.

Where two sections share a background the seam has nothing to read against, so a
shell-width Peach hairline marks it — Paper-to-Paper and Blush-to-Blush only.
Sections that bring their own field (Blush against Paper, the Ink mentors band,
the Ember closer) do not need one and do not get one.

## Verified

- `npm run build` clean, no console errors on a full-page scroll.
- All 126 images load; none broken.
- No horizontal overflow at 1440, 1280, 1024, 900, 768, 430, 390 and 360 px wide,
  checked with a scripted audit that also lists any element wider than the
  viewport. Two real overflows were found and fixed this way, both in the
  products grid — see the `minmax(0, 1fr)` and `.product__head` notes above.
- Opening one product's build notes grows that card only (795px → 1218px) and
  leaves its neighbour at 798px.
- Blog filters: counts recompute per axis, zero-result chips disable, and the
  card and list groups each disappear when empty rather than leaving a heading
  over nothing.
- Keyboard focus is visible on every interactive element; the logo wall and
  gallery captions are reachable by tab. Filter chips are real `<button>`s with
  `aria-pressed`, and the result count is a `role="status"` live region.
- Social chips carry an `aria-label`, because their text label is hidden by CSS
  below 420px and the accessible name cannot depend on it.

## Copy voice

Confident and specific, not boastful. Deliberate choices:

- The page leads with **products shipped and client work**, not competition
  wins. Competition results are real and stay on the page, but they are the last
  two cells of the stats band, and the competitions section is framed as
  pressure-testing rather than trophy-collecting.
- Avoid unless a case study proves it: innovation, disruption, cutting-edge,
  transformation, next-generation, world-class, leading, 10x.

## Withheld from the public page on purpose

The club's August 2026 internal update contained more than the site shows. These
were left off, and `src/data.js` records why next to the data they belong to:

- **Contract values** for Fresheria, SeeTemples and the inventory app. What a
  client pays is the client's commercial information.
- **Mandates still in discussion** and the executives they are being discussed
  with — Progience Technology and the community inventory/billing app.
- **The upcoming meeting** with the VP Operations of EV Trans Pvt. Ltd.
- **Internal remarks** about individual members' readiness.

The **ISRO** emblem is on the client wall at the club's explicit instruction,
and unlabelled at the club's explicit instruction. For the record: the club's own
update describes that as an exploratory visit to the ISRO incubation office, not
a signed engagement, and asked for it to stay confidential until formalised. The
club overrode both points knowingly. The comment in `src/data.js` says so, so
nobody later reads the tile as evidence of delivered work.

## Still open

1. **Two client marks come from third-party pages, not the companies' own
   sites**, because neither company has a reachable site: ALLEN Digital's is
   from its company profile on theorg.com, Velectron Labs' is from the Telangana
   government's RICH programme page. Both sources were supplied by the club.
   Swap in first-party files if the companies send them.
2. **Confirm Government of Punjab.** It was added by instruction with no
   engagement detail attached; the site names it with no claim beyond the wall's
   caption.
3. **Identify the unlabelled mark** in the breakdown grid, or drop it.
3. **The typeface** — read the real name off the original Canva/Figma file.
4. **LeadLine and Voca** are intentionally excluded from the public product
   list. Do not restore either without explicit approval.
5. ~~**Products shipped** says 10+ but only five are on the page. Send the rest.~~
   Closed, August 2026: the club restated the figure as **5+**, which the page
   can now actually stand behind. All six stats were restated at the same time —
   see the comment above `STATS` in `data.js` for the full set.
6. **Confirm Sahil Agarwal's title, and send his employer.** The title is
   recorded as "AI Architect" from the club, because LinkedIn blocks automated
   fetching. He is a **different person** from Sahil Aggarwal, CEO of Rishihood
   University, who appears in testimonials. His roster row now carries **no
   organisation mark**: the file there was the IIT Indore emblem under the label
   "AI Architect", which is a crest standing in for a job title. Send the real
   employer and the mark goes back.
7. **CompeteIQ has no public repository.** Its entry and build note come off the
   live product's own copy plus the framework its deployment reports in response
   headers. If a repo exists, point `repo` at it and the note can be read off the
   README like the other two. Nobody is credited as its builder, because nothing
   published names one beyond "Rishihood Innovation Club" — send a name and it
   gets the same builder chip as LXOS and ARTH.
8. **Both ideal-learner captions came from the club** and name the campus that
   member competed at ("At IIT Roorkee", "At BITS Pilani, Pilani"), which is not
   necessarily where the photograph was taken. Confirm before launch if that
   distinction matters to you.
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
