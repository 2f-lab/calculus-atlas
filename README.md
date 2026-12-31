# Calculus Atlas

A self-contained, chapter-by-chapter formula atlas for university calculus:
**138 formulas across 14 chapters**, each with a plain-English description and
a worked example (problem → working → answer).

No build step, no backend and no network calls — everything (KaTeX, fonts and
data) is bundled locally, so the site works offline once loaded.

## Live site

Two free static hosts serve the same files:

- **Cloudflare Pages:** <https://calculus-atlas-ccn.pages.dev/>
- **GitHub Pages:** <https://2f-lab.github.io/calculus-atlas/> (published from `main`)

Source: <https://github.com/2f-lab/calculus-atlas>.

To redeploy to Cloudflare Pages after changing files:

```powershell
npx.cmd -y wrangler@latest pages deploy . --project-name=calculus-atlas --branch=main
```

(`wrangler login` once first; `--commit-dirty=true` silences the uncommitted-changes
warning.) Pushing to `main` updates the GitHub Pages copy automatically.

## Run it

From this folder:

```powershell
python -m http.server 8001 --bind 127.0.0.1 --directory "C:\Users\brian\OneDrive\Documentos\Default Project\calculus-atlas"
```

Then open <http://127.0.0.1:8001/> in a browser.

Any static file server works too (e.g. `npx serve .`), or simply open
`index.html` from disk in a modern browser.

## Coverage

Chapters follow the order most courses teach them:

| # | Chapter | Formulas |
|---|---------|----------|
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

Every formula card follows the same pattern:

1. **The formula**, typeset with KaTeX.
2. **What it means** — a short, plain-English description.
3. **Worked example** — the problem, the working steps and the final answer.

## Features

- **Instant search** across formula names, descriptions, examples, chapter
  titles and the underlying LaTeX (accent-insensitive, all words must match).
  Press `/` anywhere to jump to the search box, `Esc` to clear it.
- **Syllabus map** and a sticky chapter contents list with scroll-spy.
- **Copy TeX** button on every card to grab the LaTeX source.
- **Diagrams** — 40 hand-plotted SVG figures (tangent/secant limits, areas,
  gradients, vector fields, slope fields, Fourier sums…) attached to the
  formulas they illustrate, each with a caption explaining how to read it.
  Figure captions are searchable too.
- **Print revision pack** — print styles strip the chrome and set all
  formulas out cleanly; searching first narrows the printout to matches.
- **Mobile-friendly** — the contents list becomes a drawer and formulas are
  measured after fonts load and scaled to fit their card. Formulas longer than
  1.55× a half-width card span the full row on desktop; on phones a `scroll →`
  pill appears under any formula that still needs a sideways swipe at the
  minimum readable size (9.6 px formula, 8.8 px working, 9.4 px answer).
- Respects `prefers-reduced-motion`.

## Verification

Tested in headless Microsoft Edge (Playwright) at 1440×1000, 1240, 1100, 1024,
390×844 and 360×800:

- **Data**: 14 chapters, 138 formulas, unique chapter ids, every required field
  present; all 414 TeX strings (138 formulas + 138 working lines + 138 answers)
  render with KaTeX `throwOnError: true`.
- **Runtime**: 414 `.katex` nodes, 0 `.katex-error`, 0 clipped answer boxes,
  0 page overflow, 0 console errors, 0 failed requests at every width.
- **Diagrams**: 40/40 figures present with unique ids; desktop and mobile
  overflow checks pass.
- **Interaction**: search (`laplace`, `zzzz` empty state, clear, chip `Green`,
  folded `l'hopital`, caption `Gibbs`, `Esc`), Copy TeX (`Copied!`), sticky
  header + scroll-spy, mobile TOC drawer open / link / `Esc`, and print media
  hiding chrome while keeping figures.
- **Assets**: 22 requests, all to the local server (no third-party hosts).

## Project structure

```
calculus-atlas/
├── index.html          Page shell (header, hero, syllabus, atlas, tips, footer)
├── styles.css          All styling, responsive breakpoints and print styles
├── app.js              Rendering, search, scroll-spy, TOC drawer, printing
└── assets/
    ├── data/           Chapter data (window.CALC_CHAPTERS), one file per part
    │   ├── 01-foundations.js
    │   ├── 02-derivative-apps.js
    │   ├── 03-integration.js
    │   ├── 04-series-geometry.js
    │   ├── 05-multivariable.js
    │   └── 06-vector-diffeq.js
    ├── katex/          Self-hosted KaTeX 0.19.4 (JS, CSS, fonts)
    └── fonts/          Self-hosted Newsreader + DM Sans (woff2)
```

Each formula entry looks like:

```js
{
  name: "Quadratic formula",
  tex: String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
  description: "Solves ax² + bx + c = 0 …",
  example: {
    problem: "Solve 2x² − 5x − 3 = 0.",
    display: String.raw`x = \frac{5 \pm \sqrt{25 + 24}}{4} = \frac{5 \pm 7}{4}`,
    answer: String.raw`x = 3 \ \text{or} \ x = -\frac{1}{2}`
  }
}
```

To add or edit a formula, edit the relevant file in `assets/data/` — no
changes to `app.js` or `index.html` are needed. Avoid backticks and `${`
inside the TeX strings.

## Tech & credits

- Plain HTML/CSS/JS, no dependencies at runtime beyond the bundled files.
- [KaTeX](https://katex.org) 0.19.4 (MIT licence) for mathematical typesetting,
  self-hosted under `assets/katex/`.
- [Newsreader](https://fonts.google.com/specimen/Newsreader) and
  [DM Sans](https://fonts.google.com/specimen/DM+Sans) fonts (SIL Open Font
  Licence 1.1), self-hosted under `assets/fonts/`.

## Licence

For private study use. KaTeX and the bundled fonts retain their own licences
(see above).
