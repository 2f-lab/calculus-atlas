# Calculus Atlas — Project Report

**Project:** Calculus Atlas — a complete, self-contained university calculus formula atlas
**Location:** `calculus-atlas/` (standalone; `miraa-muguka/` and `sundial-cycles/` were not modified)
**Local URL:** <http://127.0.0.1:8001/>
**Live sites:** <https://calculus-atlas-ccn.pages.dev/> (Cloudflare Pages) and <https://2f-lab.github.io/calculus-atlas/> (GitHub Pages)
**Source:** <https://github.com/2f-lab/calculus-atlas> (public)
**Date:** 30 December 2026

---

## 1. Executive summary

Calculus Atlas is a static, offline-capable study site containing **138 formulas in 14 ordered chapters**. Every formula includes:

- the formula itself, typeset with locally bundled KaTeX;
- a plain-English explanation of what it means and when to use it;
- a worked example with a problem, a typeset working line, and a final answer;
- for **40 selected formulas**, a hand-built inline-SVG diagram with a caption that explains how to read it.

The site has no build step, no backend, no CDN, and no third-party network requests. Everything is plain HTML, CSS, JavaScript, data files, KaTeX assets and two self-hosted typefaces. The final test pass (data validation, diagram audit, desktop/mobile interaction audit, print and offline-asset checks) finished with **zero issues**.

---

## 2. What was built

| Item | Count / result |
|---|---|
| Chapters | 14 |
| Formula cards | 138 |
| KaTeX expressions rendered | 414 (formula + working + answer per card) |
| Inline SVG diagrams | 40, each with a caption |
| External network hosts used at runtime | 0 |
| Local requests on first load | 22 (~991 KB) |
| Automated test issues remaining | 0 |

### Chapter coverage

| # | Chapter | Formulas |
|---|---------|---------:|
| 01 | Prerequisite Toolkit | 8 |
| 02 | Limits & Continuity | 9 |
| 03 | Derivatives: Definition & Rules | 9 |
| 04 | Derivatives of Elementary Functions | 8 |
| 05 | Applications of Differentiation | 10 |
| 06 | Integration: Techniques & Improper Integrals | 10 |
| 07 | Definite Integrals & Their Applications | 12 |
| 08 | Sequences & Infinite Series | 12 |
| 09 | Parametric, Polar & Vector-Valued Functions | 10 |
| 10 | Multivariable Calculus: Partial Derivatives | 11 |
| 11 | Multiple Integrals | 11 |
| 12 | Vector Calculus: Fields, Flux & Theorems | 10 |
| 13 | Differential Equations | 12 |
| 14 | Bonus: Fourier Series & Special Functions | 6 |

### Main features

- **Instant client-side search** over formula names, descriptions, worked examples, chapter text, LaTeX source and figure captions. Accent-insensitive, all-words-must-match, with result counts, chapter filter notes, empty state, clear button and a highlighted active TOC entry.
- **40 instructional diagrams**: secants approaching a tangent, IVT crossing, jump discontinuity, asymptotes, chain-rule pipeline, implicit differentiation, inverse-function reflection, MVT, concavity, Newton iteration, Riemann sums, accumulation, substitution, integration by parts, improper integrals, Taylor polynomials, convergence tests, polar wedges, parametrised curves, partial derivatives, gradients, Lagrange multipliers, double and triple integrals, Jacobians, vector fields, Green/Stokes/divergence illustrations, slope fields, Euler steps, damped oscillation, Fourier partial sums and more.
- **Automatic formula fitting**: math is measured after fonts load and scaled to fit its card; very long formulas claim a full row on desktop; a "scroll →" pill appears only when a formula still cannot fit at the minimum readable size.
- **Syllabus map** with chapter tiles, formula counts and jump links.
- **Sticky chapter contents** on desktop, a slide-in drawer on mobile, with scroll-spy highlighting the active chapter.
- **Copy TeX** button on every card.
- **Print revision pack**: printing hides navigation/chrome, switches the grid to a linear sheet, avoids breaking cards and figures across pages, and respects any active search filter.
- **Accessibility**: skip link, semantic landmarks and headings, labelled controls, visible focus rings tuned separately for light and dark surfaces, keyboard-friendly drawer (focus moves in, `Esc` closes), and a `prefers-reduced-motion` mode.
- **Responsive layout** from 360 px phones to wide desktops.

---

## 3. How it was built

### 3.1 Architecture and file map

```
calculus-atlas/
├── index.html            Page shell: header, hero, syllabus, atlas, tips, footer
├── styles.css            ~2,950 lines: design system, cards, figures, responsive, print
├── app.js                ~1,650 lines: rendering, diagrams, fitting, search, TOC, print helpers
├── README.md             Usage and verification notes
├── REPORT.md             This report
├── assets/
│   ├── data/             Six chapter data files (1,508 lines total, window.CALC_CHAPTERS)
│   │   ├── 01-foundations.js
│   │   ├── 02-derivative-apps.js
│   │   ├── 03-integration.js
│   │   ├── 04-series-geometry.js
│   │   ├── 05-multivariable.js
│   │   └── 06-vector-diffeq.js
│   ├── katex/            Self-hosted KaTeX 0.19.4 JS, CSS and fonts
│   └── fonts/            Self-hosted Newsreader and DM Sans woff2 files
└── .gitignore
```

The site is deliberately dependency-free at runtime beyond the bundled assets: no framework, bundler, package manager, or server-side code. Opening `index.html` in a modern browser works; a local static server is recommended so that fonts and clipboard permissions behave exactly like production.

### 3.2 Content pipeline

1. **Authoring data.** Each chapter file registers its chapter on `window.CALC_CHAPTERS` with an `id`, `title`, `intro`, and a `formulas` array. Each formula stores:
   - `name`, `tex`, `description`;
   - `example.problem`, `example.display`, `example.answer`.
   TeX is written with `String.raw` template literals to keep backslashes readable.
2. **Validation.** A Node script loads all six data files and KaTeX, checks every required field, checks chapter-id uniqueness, and renders all 414 TeX strings with `throwOnError: true`. Final result: 14 chapters, 138 formulas, 0 duplicate ids, 414/414 rendered, 0 errors.
3. **Rendering.** At startup `app.js` reads the global chapter list and builds each chapter section and formula card in the DOM. KaTeX renders in display mode for the formula and working line, and inline mode for the answer. The formula number, worked-example id and anchor id are generated consistently (`f-10-5`, `#f-10-5`, Figure 10.5, Example 10.5).
4. **Diagrams.** A `DIAGRAMS` map in `app.js` is keyed by formula number (`"3.1"`, `"10.5"`, …). Each entry is a function returning `{ caption, svg }`; small helper functions (axes, plots from sampled functions, arrows, etc.) keep the SVGs consistent. The SVG is inserted as a `<figure class="formula-figure">` between the formula box and the description, with `<figcaption><span class="fig-label">Figure N</span>…</figcaption>`. Captions are concatenated into the card's search index, so searching a caption term such as **Gibbs** finds the Fourier series card.
5. **Design system.** The editorial look is built from CSS custom properties: ink navy, paper cream, persimmon accent, gold highlights, Newsreader display serif, DM Sans interface type, graph-paper dot grids, soft card shadows and chapter numerals. Math sits on its own dotted "paper" panel so formulas read as the centrepiece.

### 3.3 Formula fitting (the hardest part)

Mathematical typesetting does not wrap like prose, so the site measures and fits each display after fonts are ready:

1. **Reset** all inline font sizes and full-row flags in one batch.
2. **Measure once**: for every formula, working line and answer, read available width, container font size and the natural rendered width of the KaTeX box.
3. **Full-row promotion**: on two-column desktop layouts, a formula wider than **1.55×** its half-width card moves to a full-row card (`grid-column: 1 / -1`) and is re-measured. The 1.55 threshold means only genuinely long formulas take the full row (19 cards at 1440 px); mildly long ones scale down slightly instead of fragmenting the grid.
4. **Scale once**: choose the new container font size from the measured ratio, never letting formula/working/answer math fall below **9.6 px / 8.8 px / 9.4 px**.
5. **Verify once**: re-measure changed boxes and nudge any that are still a hair too wide.
6. **Flag overflow**: if a box still overflows at the minimum size, its frame receives `.is-scrollable`, revealing the **scroll →** pill under the box.

Fitting is re-run (debounced) on font load, window load, a 650 ms safety timer and window resize. The outer formula/working box is the single horizontal scroll container, so the pill, scrollbar and swipe gesture all refer to the same region.

### 3.4 Bugs found and fixed during the final test pass

These were real defects discovered by the automated browser audit, not cosmetic tweaks:

- **Shrink-wrap measurement bug.** KaTeX styles `.katex-display > .katex` as a full-width block, so measuring its width always returned the container width and the desktop fitting logic never triggered. The atlas CSS now sets that element to `display: inline-block`, which makes the measured width the true formula width and centres it through the parent's `text-align: center`.
- **Reduced-motion transition trap.** The original reduced-motion block set `transition-duration: 0.01ms` on `*`, but left `transition-property` at its default `all`. That accidentally enabled a transition on **every property of every element** for users who prefer reduced motion — thousands of animations, minute-long mobile loads in testing, and stale measurements while fitting. Replacing it with `transition: none !important` removed the overhead and made fitting deterministic.
- **Silent mobile crop.** Some long formulas cannot fit a 360–390 px phone even at 9.6 px. Previously the inner box scrolled invisibly and looked cut off. Now the inner display wrapper no longer scrolls, the outer box does, and a right-aligned **scroll →** pill appears whenever a box overflows.
- **Over-aggressive wide-card rule.** The initial 1.12× promotion threshold pushed most cards to full width at 1240 px; raising it to 1.55× restored a balanced two-column layout.
- **Figure bugs** fixed during diagram QA: the Fourier square-wave path started with an invalid empty `M` command (`"14.1"`), the polar-wedge helper called `ell` without passing its centre (`"10.5"`), and the vector-field figure (`"11.4"`) was re-centred and enlarged.

### 3.5 Search, navigation and print

- **Search** folds case and diacritics, normalises punctuation/apostrophes, then requires every query token to appear in the card's search blob. Matching chapters stay visible; chapter headers show how many of their formulas matched. The toolbar recomputes the sticky offset when the result/status row appears, so anchor jumps stay aligned on mobile.
- **Navigation** uses an IntersectionObserver-style scroll handler (throttled with `requestAnimationFrame`) to update the progress bar, active TOC link, "to top" button and sticky variables. The mobile drawer locks body scroll, moves focus to its close button, closes on link click or `Esc`, and restores focus to the toggle.
- **Copy TeX** uses the async Clipboard API when available and falls back to a hidden textarea + `execCommand("copy")`; the button label changes to "Copied!" for two seconds.
- **Print** is driven by an extensive `@media print` block: chrome, sidebar, tips and animations are hidden; cards and figures get `break-inside: avoid`; math is forced to fixed print sizes and visible overflow; the scroll pill is hidden.

---

## 4. How to use it

### Start it

```powershell
cd "C:\Users\brian\OneDrive\Documentos\Default Project\calculus-atlas"
python -m http.server 8001 --bind 127.0.0.1
```

Open **<http://127.0.0.1:8001/>**. Any static server works (`npx serve .`, VS Code Live Server), or open `index.html` directly.

### Study workflow

1. **Browse by chapter** — use the syllabus tiles, the "Start with Chapter 1" button, or the sticky chapter contents. On phones tap **Chapters** to open the drawer.
2. **Read a card** — formula first, then (when present) the figure, then the plain-English meaning, then the worked example with its working line and boxed answer.
3. **Search** — click the search field or press `/` anywhere. Type a topic (`laplace`), a name fragment with or without accents (`l'hopital`), or a diagram phrase (`Gibbs`). Press `Esc` to clear. To narrow a printout, search first and then print.
4. **Copy a formula** — press **Copy TeX** to put the raw LaTeX on the clipboard for notes, slides or a problem set.
5. **Print / save as PDF** — press **Print atlas** (or `Ctrl+P`). The print stylesheet produces a clean revision pack: no header/sidebar/toolbar, one card per block, figures kept with their cards, and only the cards matching an active search.
6. **Jump to a card** — every card has a stable anchor (`index.html#f-10-5`), useful for linking from a syllabus or notes.
7. **Phones** — formulas scale down to fit; if a particularly long formula still cannot fit, a **scroll →** pill appears below it. Swipe horizontally inside the formula box to see the rest.
8. **Reduce motion** — if your OS requests reduced motion, hover lifts and entrance animations are disabled.

### Updating content

- Edit or add formulas in `assets/data/*.js` (no changes to `app.js` needed). Avoid backticks and `${` inside TeX strings.
- Add a diagram by adding an entry to `DIAGRAMS` keyed by the formula number, returning `{ caption, svg }`.
- After edits, run the site and re-check the data script from the verification section, or simply reload and inspect the affected card.

---

## 5. Test results

All browser testing was run in headless Microsoft Edge through Playwright against the local server, with viewports **1440×1000, 1240, 1100, 1024, 390×844 and 360×800**.

### 5.1 Data validation (Node + KaTeX)

```
chapters: 14 | formulas: 138 | duplicateChapterIds: 0 | rendered: 414 | bad: []
```

### 5.2 Desktop audit (1440×1000)

- 138/138 cards rendered; 414 KaTeX nodes; **0 KaTeX errors**; 11 local font faces loaded.
- 0 clipped formulas, 0 clipped working lines, 0 clipped answers; page overflow 0 px.
- 19 full-row cards; fitted math sizes 9.8–17.6 px.
- Sticky header 68 px + toolbar 70 px = 150 px offset; chapter 6 top lands at 150 px; active TOC matches; progress bar updates; back-to-top appears.
- Print media: header, toolbar, sidebar and exam-tips hidden; formula grid becomes a single block column; scroll cue hidden; figures remain visible; `.math-frame` print margins applied (7 pt / 5 pt).

### 5.3 Mobile audit (390×844, DPR 2)

- 138/138 cards, 414 KaTeX nodes, **0 KaTeX errors**, 0 page overflow, 0 clipped answers.
- Mobile drawer: initially `aria-hidden="true"`, opens with focus on Close, body locked, chapter 5 link scrolls to `#ch-5` at the correct 191 px offset, `Esc` closes and returns focus to the toggle.
- Search `taylor`: 13 formulas in 3 chapters; sticky offset updates to 231 px when the status row appears.
- 65 formula boxes and 27 working-line boxes still need horizontal scrolling at the minimum font size; **every one carries the scroll cue** (cue/overflow mismatch count: 0). At 360 px the counts are 78 and 42. All answers fit.

### 5.4 Diagram audit

- 40/40 figures found, 40 SVG roots rendered, 0 missing, 0 extra, 0 console errors, 0 overflow on desktop or mobile.
- Spot-checked renders: 3.1 (secants → tangent), 7.1, 10.5 (polar area, including the fixed wedge helper), 11.4 (enlarged vector field), 12.5, 14.1 (Fourier partial sums) and mobile 3.1 / 11.4.

### 5.5 Search, copy, offline checks

- `laplace` → 2 cards, 1 chapter; `zzzz` → 0 cards, empty state shown, TOC cleared; clear button → 138 cards.
- Chip `Green` → 10 vector-calculus cards; `l'hopital` → L'Hôpital's rule; `Gibbs` (caption only) → Fourier series; `Esc` → cleared, 138 cards.
- Copy TeX on card 1.1 → label "Copied!" and `is-copied` class applied.
- All 22 first-load requests go to `127.0.0.1:8001`; no external hosts.
- Transfer size on first load ~991 KB (including KaTeX fonts/CSS and page fonts).

### 5.6 Performance note

In the headless test environment the page becomes interactive and fully rendered in roughly 7–18 seconds on first load (timings vary with machine load), with first contentful paint around 6.5 seconds in a typical run. The work is dominated by KaTeX rendering 414 expressions and laying out 138 cards and 40 SVGs in one document. Once loaded, search, drawer, copy, scroll-spy and resizing are immediate; repeat visits benefit from browser caching. The removal of the accidental global transitions made the reduced-motion path dramatically faster than before.

---

## 6. Strengths

1. **Complete and coherent scope.** 138 formulas cover Calculus I–IV, ODEs and a Fourier/special-functions bonus in a sensible teaching order, with consistent structure on every card.
2. **Truly self-contained.** No CDN, no tracking, no API keys, no backend, no build tooling. It works on a plane, in a computer lab with restricted network, or from a USB stick.
3. **Explains as well as lists.** Every formula pairs the symbolic statement with plain English and a worked example — the gap most formula sheets leave.
4. **Visual explanations.** The 40 diagrams are crisp vector graphics that scale cleanly, print well, follow the site's palette, and are searchable by caption.
5. **Robust math layout.** Long formulas are fitted automatically rather than overflowing cards; on desktop the longest claim a full row; on phones any remaining overflow is explicitly signalled instead of silently cropped.
6. **Fast interaction after load.** Client-side search covers text, LaTeX and captions; anchors, scroll-spy and the mobile drawer behave consistently.
7. **Print-ready revision pack.** Printing (optionally after a search) produces a clean, card-per-block document with figures kept intact.
8. **Accessible and responsive.** Keyboard operation, focus management, ARIA state, contrast-checked palette, reduced-motion support, and layouts tested down to 360 px.
9. **Easy to extend.** Content lives in six plain data files; adding a formula requires no code changes, and diagrams are ordinary JS functions.

---

## 7. Weaknesses and limitations

1. **Client-side rendering cost.** Rendering 414 KaTeX expressions and 40 SVGs in the browser makes first load slower than a server-rendered or pre-built static HTML site, especially on low-end phones. The measured 7–18 s in headless Edge is an upper bound (headless software rendering is slow), but the page would benefit from pre-rendering cards at build time or lazy-rendering off-screen cards.
2. **Not all formulas have diagrams.** 40 of 138 cards include figures. The remaining 98 rely on typeset math, description and worked example. Adding more is straightforward but time-consuming.
3. **Some formulas still scroll sideways on phones.** At 390 px, 65 formulas and 27 working lines exceed the minimum readable size; at 360 px, 78 and 42. They are now clearly labelled with "scroll →", but a student must still swipe to read the whole expression. Splitting long formulas into multi-line layouts would be better; KaTeX does not auto-wrap display math by default.
4. **Content is hand-authored.** Formulas and examples were written and checked by data validation and spot review, not by a formal mathematical proof or a disciplinary review board. A few edge cases or notation preferences may need instructor review before classroom adoption. KaTeX renders with `strict: "ignore"` and `trust: false`, so unusual TeX inputs are tolerated rather than flagged.
5. **No learning features beyond the atlas.** There is no progress tracking, quizzing, spaced repetition, bookmarking, dark mode, or user accounts. It is a reference and revision aid, not a course platform.
6. **Search is literal.** All words must match (with accent folding), with no fuzzy matching or stemming; a typo yields the empty state.
7. **Static single page, no checked-in tests or CI.** The project is now a public git repository (`2f-lab/calculus-atlas`, pushed to GitHub with Pages from `main`), but it has no automated test suite checked in; the Playwright and Node verification scripts used here live outside the project folder in a temp directory. Re-running them later requires those scripts or recreating equivalent checks.
8. **Print pagination is browser-dependent.** Cards avoid internal page breaks, but exact page counts and heading placement depend on the browser's print engine.
9. **Digital accessibility is solid but not formally audited.** The implementation uses semantic HTML, labels and focus management, but it has not been through a screen-reader walkthrough or a WCAG conformance audit.

---

## 8. Why I recommend it

I recommend Calculus Atlas as a **study companion and revision tool for university students**, and as a **ready-made reference handout for tutors**:

- For a student revising for exams, it puts the statement, the meaning, a worked example and (often) a picture of the idea in one searchable place — and it prints cleanly into a personalised revision pack (search "Taylor", then print).
- For a student on the bus or in a lab with poor Wi-Fi, it is fully self-hosted and loads every formula and diagram locally, with no ads or tracking.
- For a tutor or lecturer, it is a clean baseline of 138 formulas that is trivially editable through six data files, with a consistent visual identity and print styles already done.
- For someone learning web development, it is a readable example of a framework-free interactive site: data-driven rendering, accessible navigation, search, responsive CSS, print CSS and progressively enhanced interactions.

It is **not** a replacement for a textbook, lecture notes or practice problems — it does not teach a topic in depth or adapt to your level. Used alongside a course, however, it answers the most common revision question — *"What does this formula mean, and how do I actually use it?"* — faster than almost any general-purpose resource, and it works offline.

---

## 9. If work continues

Highest-impact next steps, in order:

1. Pre-render the cards to static HTML at authoring time (or lazy-render off-screen chapters) to cut first-load time sharply.
2. Add more figures to high-value formula cards (at least one per chapter core), and consider two-line typesetting for the longest mobile formulas.
3. Check in the verification scripts and add a small `tests/` runner so future content edits can be re-verified with one command.
4. Optional study features: bookmarking, quiz mode, a print-selection mode, and dark theme.

---

## 10. Quick reference

| Task | How |
|---|---|
| Local URL | <http://127.0.0.1:8001/> |
| Start server | `python -m http.server 8001 --bind 127.0.0.1 --directory "C:\Users\brian\OneDrive\Documentos\Default Project\calculus-atlas"` |
| Search focus / clear | `/` / `Esc` |
| Copy a formula | **Copy TeX** on any card |
| Print revision pack | **Print atlas** or `Ctrl+P` (search first to filter) |
| Edit content | `assets/data/*.js` |
| Add a diagram | Add a keyed entry to `DIAGRAMS` in `app.js` |
| Docs | `README.md` (usage + verification) and this report |
