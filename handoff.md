# Arthakram website handoff

Last updated: 4 August 2026

## Read first

This is an existing Vite and React site. Do not replace the project structure. Read `goal.md`, `src/data.js`, `SEO-PLAYBOOK.md` and this file before changing copy or layout.

The working tree already contains edits from the current design build. They belong to the user. Do not revert them.

## Product goal

Arthakram is the student-led product and consulting club at Rishihood University. The site must feel like a small agency that can show its work, not a generic college club page.

The proof order is deliberate:

1. Client work and results
2. Products that can be inspected
3. Business writing and product breakdowns
4. Competition record
5. Mentors and university endorsements
6. Current team
7. Clear routes for companies and students

Copy must be specific. Do not use generic agency language, invented metrics or AI-style claims.

## Design direction

The external visual reference is the Stallion Agency website design on Dribbble:

https://dribbble.com/shots/27081492-Stallion-Agency-Website-Design

Use it as composition inspiration only. Do not copy its artwork, wording or brand identity.

The Mobbin-inspired idea is the clean, editorial product presentation: strong screen renders, restrained labels, tight grids and clear product context. Mobbin is not an Arthakram brand mark. Do not place the Mobbin logo on the public site or imitate it. Product renders must come from the real products in `public/products/`.

The actual visual system comes from Arthakram's brand assets and the rules in `goal.md`:

- Paper `#FFF3ED` is the main canvas.
- Ember `#FC6912` is rationed.
- Graphite `#443D39` is body text.
- Ink `#000000` is headline text.
- Figtree is the working typeface.
- Cropped arcs are the main graphic device.
- Never use white text on Ember.
- Never invent a company logo.

## Content sources

- `Arthakram Brochure 2026.pdf` is the main content source.
- `src/data.js` contains the public facts and source notes used by the site.
- User-supplied photos and real organization logos are stored under `public/people/`, `public/team/` and `public/logos/`.
- Public team links and social links are stored in `src/data.js`.

Keep contract values, unsigned work and confidential work off the public site.

## Main code map

- `src/App.jsx`: Page sections and page order
- `src/data.js`: Copy, metrics, people, products, projects and links
- `src/styles.css`: Full design system and responsive layout
- `src/components/Hero.jsx`: Hero content and layout
- `src/components/Nav.jsx`: Main navigation
- `src/components/Bits.jsx`: Shared visual and content primitives
- `src/hooks.js`: Motion and scroll behavior
- `index.html`: Metadata, Open Graph tags and JSON-LD
- `public/robots.txt`: Search and AI crawler access
- `public/sitemap.xml`: Canonical URL submitted to search engines
- `public/llms.txt`: Experimental machine-readable entity summary
- `SEO-PLAYBOOK.md`: Launch, publishing and measurement plan

## Important design decisions already made

- LeadLine and Voca are not shown in the product list.
- LXOS is the flagship product and includes real screen renders.
- LXOS endorsements name Sandeep Sarmah and Soumya Aggarwal with supplied photos.
- Ankit Goswami's portrait has a dedicated crop and must stay face-centered.
- Mentor organization logos are real supplied marks. They sit at the bottom-right of the portrait area and must remain visually prominent.
- The hero affiliation line reads `A student-led club at` and uses the Rishihood University mark.
- Section spacing was tightened because the earlier layout had large empty gaps.
- The page is responsive and uses reduced-motion support.

## SEO and generative search work completed

- Canonical metadata, title and description
- Open Graph and X link-preview metadata
- Organization, WebSite, WebPage and visible FAQ structured data
- Sonipat, Haryana location and Rishihood University parent relationship
- Search crawler directives for Google and Bing through the wildcard rule
- Explicit access for OpenAI, Anthropic and Perplexity crawlers
- XML sitemap
- Web manifest
- `llms.txt` summary
- A visible `About Arthakram` answer block in the React page
- A non-JavaScript text fallback
- A detailed query and publishing plan in `SEO-PLAYBOOK.md`

## Current blocker

`https://arthakram.rishihood.edu.in/` did not resolve in public DNS on 4 August 2026. It is still used as the intended canonical address. The owner must connect the subdomain to the production deployment before submitting the sitemap or expecting indexing.

If the final domain changes, update all occurrences in:

- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`
- `public/llms.txt`
- `SEO-PLAYBOOK.md`

## Next high-value work

The homepage foundation is ready. The strongest next move is separate, indexable pages for each case study, product and article. A single long homepage cannot rank for every relevant question.

Recommended first pages:

1. Apollo MedSkills case study
2. Lakshadweep Government field study
3. Renewlium supply chain project
4. LXOS product page
5. Arthakram membership page
6. Arthakram partnership page

Each page needs a unique title, visible author, publish date, update date, source links, original images and its own canonical URL.

## Validation

The current production build passes with `npm run build`. The local preview runs at `http://127.0.0.1:5173/` and has been opened in Chrome.
