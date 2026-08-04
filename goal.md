# Arthakram website — goal, aesthetics and requirements

The spec this site is built against. `handoff.md` records *what was built and
where every fact came from*; this file records *what it has to be*. Read this
before changing design or copy.

---

## 1. The goal

A production-ready single-page site for **Arthakram**, the Product & Consulting
Club at Rishihood University.

It has to read like a team that does real work for real clients — a studio that
happens to sit inside a university, not a college society page. The visitor
should be able to answer three questions in under a minute:

1. Do these people actually ship things? (products, client mandates)
2. Does anyone credible vouch for them? (university leadership, mentors)
3. How do I hire them or join them? (one inbox, two tracks)

---

## 2. Aesthetics

### 2.1 The rule that governs everything

Every colour, ratio and type value comes from
`../Arthakram-Brand-Guidelines.pdf` v1.0, which was measured out of the source
artwork rather than matched by eye. **Do not introduce a colour, radius or
typeface that is not in that document.** An earlier draft of this site used a
blue palette that was not the Arthakram brand at all; that is the failure mode
to avoid.

### 2.2 Palette and proportion

| Role | Value | Intended share of surface |
| --- | --- | --- |
| Paper | `#FFF3ED` | **48%** — the canvas, and deliberately *not* `#FFFFFF` |
| Ember | `#FC6912` | **~22%**, rationed |
| White | `#FFFFFF` | ~10%, for cards |
| Graphite | `#443D39` | body copy |
| Ink | `#000000` | headlines, wordmark |

Support: Quill `#FC6E1A` (logo only), Sunrise `#FF9557`, Blush `#FFE6D8`,
Peach `#FFD4BA`. Gradient is `180deg #FC6F1C → #FF9557` — **top to bottom only,
dark into light. Never sideways, never reversed.**

`#D9D9D9` is a placeholder grey left in the brochure by the design tool. It is
not part of the palette and must not appear.

> **Orange reads as loud because it is rationed. When a layout starts feeling
> generic the cause is almost always too much orange, not too little.**
> Paper is meant to be the biggest block on the page. It is doing the work.

### 2.3 Contrast is a hard constraint, not a preference

These are the rules that break most often. They are enforced in `styles.css`.

| Pairing | Ratio | Rule |
| --- | --- | --- |
| Ink on Ember | 7.17 | **This is how you put text on orange.** |
| Ink on Paper | 19.30 | headlines |
| Graphite on Paper | 9.78 | body |
| Graphite on Ember | 3.63 | large text only — avoid |
| **White on Ember** | **2.93** | **FAILS. Never do this.** |
| **Ember on Paper** | **2.69** | **FAILS for text.** Fills, rules, accents only. |

Two consequences worth stating outright, because both were live bugs:

- The closing section is a full Ember band carrying **Ink** type. It cannot be
  Ember type on Paper — that is what made the giant "1%" look faded.
- The hero's orange arc stays on the photograph side. It must not sit under the
  Graphite lede, and it must not sit under the logo (an Ember quill on an Ember
  field disappears).

Small Graphite text that might land on orange goes inside a white **soft card**
instead. That is what the hero's figure-and-stats card is for.

### 2.4 Typography

The guidelines could not recover the typeface name — all text was outlined
before export — but narrowed it by letterform analysis to a geometric-humanist
sans with a double-storey `a`, a single-storey `g` with an open hooked tail and a
tall x-height: **Figtree, Hanken Grotesk, Mulish or Nunito Sans**, explicitly
ruling out **Poppins and Montserrat**.

**Figtree** is in use. If someone reads the real name off the original Canva
file, change `--sans` in `src/styles.css` — one line, one place.

Rules, all from the kit:

- Headings bold with negative tracking; body regular with none.
- Eyebrows: uppercase, `0.19em` tracking, **always Ember, always short**.
- Body measure capped near **65 characters**.
- Bold is the only inline emphasis. No italics, no underlines except links.
- **Sentence case for headings.** Uppercase is reserved for eyebrows and badges.

### 2.5 The visual devices

These are what make a page read as Arthakram, and they are the first thing lost
when someone new builds a screen. All are CSS utilities.

- **Cropped arc** (`.arc`) — giant circles bled off the edge so only an arc
  reads. The load-bearing shape. It must exit through a page edge; an arc sliced
  by a section boundary mid-layout leaves a hard straight line and reads as a
  mistake.
- **Counter-arc** (`.counter-arc`) — a thin Graphite stroke sweeping against the
  orange mass. **Always unfilled.**
- **Pill badge** (`.badge`) — solid Ember, ~7pt radius, **Ink text**.
- **Marker highlight** (`.mark`) — a Peach block behind one or two words with a
  thin Ember underline. **Headlines only.** Used on "boardroom" in the hero.
- **Soft card** (`.soft-card`, `.hero__card`) — white panel, ~8pt radius, Blush
  footer strip carrying the label.
- **Oversized Peach quote glyph** — decorative, sits behind testimonial text,
  never clipped in half by the card edge.
- **Feather mark** — the quill alone for favicons and stamps. On Ember, the kit
  specifies the solid-white mark.

### 2.6 Logo

`public/brand/*.svg` is **live vector traced from the bezier paths on page 3 of
the guidelines PDF**, not a rasterised screenshot. The lockup is exactly
**1.708:1** and the quill is exactly `#FC6E1A`. Do not re-type the wordmark — it
is custom lettering, not a font. Do not recolour the quill to anything but
orange or white. Below 120px wide, use the feather alone.

### 2.7 Motion

Motion is there to make the page feel built, not to perform. It should be
noticeable once and invisible after.

- Scroll reveals via IntersectionObserver, staggered within a group.
- Hero lines rise out of clipping masks, fired after `document.fonts.ready` so
  words rise in their final typeface instead of reflowing mid-animation.
- Stat counters count up. They must not sit at a misleading `0+` when partly on
  screen — the observer threshold is `0` for exactly this reason.
- Logo wall: two rows, opposite directions, **pausing on hover and focus** so the
  marks are readable rather than just moving.
- Cropped arcs drift slowly on scroll. They must never rotate far enough to read
  as a spinning graphic.
- Card hover: a small lift plus a slow image scale.

**`prefers-reduced-motion: reduce` disables all of it.** The brand kit asks for
this explicitly; it is not optional.

### 2.8 What "does not look like AI slop" means concretely

This was the user's primary quality bar, so it is written down as testable rules:

- **No stock photography, no fake logos, no invented client marks, no
  AI-generated gradient filler.** Every photograph on this site was extracted
  from the club's own brochure or supplied by the club. Every third-party logo is
  the real mark.
- **No generic sections.** No "Our Values", no "Why Choose Us", no three-icon
  feature triptych with lorem-adjacent copy.
- **Real numbers or no numbers.** Never a plausible-looking metric.
- **No purple-to-blue gradients, no glassmorphism, no floating 3D blobs.** The
  brand's shape language is the cropped arc, and that is enough.
- **Specific copy over adjectives.** "3 weeks on-site across Agatti and Amini
  Islands" beats "extensive fieldwork".
- Banned unless a case study proves it: *innovation, disruption, cutting-edge,
  transformation, next-generation, world-class, leading, 10x.*

---

## 3. Copy voice

**Confident, not fame-hungry.** This was an explicit correction and it shapes the
page order.

- **Lead with what was built and delivered.** Products shipped and client work
  come first; the competition record is real, stays on the page, and sits in the
  last two cells of the stats band rather than the headline.
- Competitions are framed as pressure-testing a thesis against people with no
  reason to be kind, not as trophy collection. Photo badges stay neutral —
  "Core team", not "Winners".
- Spread the proof out. No single section should carry the whole argument.
- State things plainly and let the evidence do the boasting.

---

## 4. Requirements, as defined

### 4.1 Content and sourcing

- Read the brochure and brand guidelines properly; the brochure is image-only and
  must be read page by page.
- **Nothing invented.** No outcomes, metrics, client names, dates, partnerships
  or bios without a source. Where sources disagree, record the conflict in a
  comment and use the more authoritative one.
- Treat members' individual achievements as **the club's** achievements.
- Use **real brand logos** for the products studied, and for client
  organisations. A mark goes on the page only if it came from that
  organisation's own domain. Where no licensed file exists, the name is set in
  our own typeface — **an invented mark is worse than a wordmark.**
- All content lives in `src/data.js` with provenance comments.

**What does not go on a public page, even when it is true.** Internal club
updates carry things the site must not repeat. Three standing exclusions:

- **Contract values.** What a client pays is the client's commercial
  information, not a credential.
- **Unsigned work.** A mandate still in discussion, and the name of the
  executive it is being discussed with, stay off the page until terms exist.
- **Anything flagged confidential** by the club stays off until the club says it
  is formalised.

These are recorded in `src/data.js` next to the data they were withheld from, so
the next person does not "helpfully" add them back.

### 4.2 Structure

Nav → Hero → featured testimonial → stats → positioning → client work →
**products** → **blogs** → breakdown wall → competition wins → mentors →
testimonials → team → partner/join → closer → footer.

- **Hero:** photograph sits *alongside* the headline, both columns starting on the
  same line. No eyebrow above the headline. Rishihood University is named
  on-screen via a co-brand line and the university's own mark.
- **Featured testimonial** runs directly under the hero — social proof high on the
  page, not buried.
- **Client work:** three photographed case studies, then the mandates in
  delivery right now as compact cards, then a wall of the organisations our
  members have worked with. The wall is **not its own section** — it is proof
  attached to the work, and its caption says plainly that it mixes club mandates
  with member engagements so no endorsement is implied.
- **Products:** LXOS gets the long treatment, because it is the one going
  campus-wide: an Ember headline panel with its real dashboard screenshot, a
  three-shot strip, endorsements and a builder credit — then, on Paper below it,
  **the nine modules that ship in it** and **the four-role permission matrix**.
  ARTH and GitRescue follow in a grid. **Use real product imagery, not
  placeholders.**
- **Build notes:** every product carries one, in a collapsed `<details>` panel:
  stack, internal shape, the decisions taken, and what is still open. Every line
  is read off that repository's README, architecture block or CI config. If the
  repo does not say it, it does not go in.
- **Categories and tags:** every product and every blog carries a category and a
  short set of tags. Both describe the thing itself — the sector a piece argues
  about, the parts a product is made of. They are not keywords chosen for effect.
- **Blogs:** **six as cards**, three across, two rows: the five Medium
  breakdowns plus the strongest LinkedIn field note. The remaining field notes
  run as a **vertical list** underneath, tagged the same way. Everything opens on
  the platform it was published on.
- **Mentors:** an **editorial roster**, not a grid of six identical cards. One
  numbered row each: a single portrait size across the roster, the organisation's
  own mark beside the role, the subject they actually taught, the bio, and a
  profile link where one exists. Guest lecturers and standing mentors are
  labelled as such, because the sources distinguish them. **No mentor is ranked
  above another** — nothing in the sources supports a ranking. Where a photo
  cannot be licensed or obtained, an initials monogram stands in rather than a
  stock face.
- **Socials:** LinkedIn, Instagram and GitHub, **on one line**, each chip filled
  with that platform's **own brand colour** (Instagram uses its real five-stop
  gradient). They sit in the hero's right column so that area is never empty, and
  repeat in the footer. GitHub's mark inverts on the dark footer, per its own
  brand guidance.

### 4.3 Layout and rendering

- Must render correctly on **laptop and mobile**. Verified by script at 1440,
  1280, 1024, 768, 390 and 360 px: zero horizontal overflow, zero failed images,
  zero console errors.
- Authored headline line breaks are deliberate and hold on wide screens; below
  1120px the headline is allowed to wrap.
- Portrait photographs are pre-cropped to the aspect their frame uses, so the
  frame never crops a face a second time. Faces need headroom — a cropped
  forehead is a bug.
- Team portraits are padded to a uniform 4:5 canvas so the grid reads at one
  consistent scale.

### 4.4 Performance

- Serve WebP for alpha cutouts and the logo wall; keep JPG fallbacks only for
  photographs. PNG fallbacks that no current browser fetches are dead weight.
- Size every asset to its actual display dimensions, not its source dimensions.
- Photographs lazy-load; marquee logos do **not** — a lazy image in a
  permanently-moving strip pops in blank.

### 4.5 Accessibility

- Visible focus on every interactive element.
- Alt text on every meaningful image; decorative arcs are `aria-hidden`.
- Gallery captions and logo-wall tiles reachable by keyboard.
- Contrast table in §2.3 is binding.

---

## 5. Definition of done

- [x] `npm run build` clean, no console errors
- [x] No horizontal overflow at 1440 / 1280 / 1024 / 768 / 390 / 360
- [x] No failed or broken images at any of those widths
- [x] Palette, type and devices match the brand kit
- [x] Every contrast pairing in §2.3 respected
- [x] `prefers-reduced-motion` honoured
- [x] Every fact traceable to a source recorded in `handoff.md`
- [ ] Open items in `handoff.md` closed by the club
- [ ] Deployed (no hosting or domain configured yet)

---

## 6. Guardrails

- Keep components small; content stays data-driven in `src/data.js`.
- Do not put white text on Ember, or Ember text on Paper.
- Do not add outcomes, metrics, partnerships or bios without a source.
- Third-party logos identify products the club has studied, and the page says so
  next to the wall. Never imply endorsement or a client relationship.
- Do not deploy or push anything external without explicit approval.
