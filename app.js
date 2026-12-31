/* ==========================================================================
   Calculus Atlas — application
   Renders chapters from window.CALC_CHAPTERS, typesets with KaTeX and wires up
   search, navigation, scroll-spy, print handling and small UI helpers.
   ========================================================================== */
(() => {
  "use strict";

  const chapters = Array.isArray(window.CALC_CHAPTERS) ? window.CALC_CHAPTERS : [];
  const totalFormulas = chapters.reduce((sum, ch) => sum + ch.formulas.length, 0);
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const pad2 = (n) => String(n).padStart(2, "0");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileToc = window.matchMedia("(max-width: 1023px)");

  const CHAPTER_BLURBS = {
    "prerequisites": "Algebra, trig and log rules you will reuse in every chapter.",
    "limits-continuity": "What functions approach — and exactly where they break.",
    "derivative-foundations": "Slope from first principles to the chain rule.",
    "elementary-derivatives": "Trig, inverse trig, exponential, log and hyperbolic rules.",
    "applications-differentiation": "Extrema, MVT, L'Hôpital, related rates and Newton's method.",
    "integration-techniques": "Substitution, parts, trig substitution, partial fractions, numerics.",
    "definite-integrals": "Area, volume, arc length, work, averages and centroids.",
    "sequences-series": "Convergence tests, power series and Taylor expansions.",
    "parametric-polar-vectors": "New coordinate systems, curvature and moving frames.",
    "multivariable-derivatives": "Partial derivatives, gradients, Hessians and Lagrange multipliers.",
    "multiple-integrals": "Double and triple integrals in Cartesian, polar and spherical coordinates.",
    "vector-calculus": "Green, Stokes, divergence — the big four theorems of field theory.",
    "differential-equations": "First-order, second-order, Laplace transforms and series solutions.",
    "bonus": "Fourier series, Gamma, Beta and the Gaussian integral."
  };

  const PARTS = [
    { upTo: 3, label: "Foundations" },
    { upTo: 7, label: "Single-variable calculus" },
    { upTo: 9, label: "Series & geometry" },
    { upTo: 11, label: "Multivariable calculus" },
    { upTo: 13, label: "Vector calculus & ODEs" },
    { upTo: 14, label: "Bonus topics" }
  ];

  const partLabel = (chapterNumber) => {
    const part = PARTS.find((p) => chapterNumber <= p.upTo);
    return part ? part.label : "Calculus";
  };

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const fold = (value) =>
    String(value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u2018\u2019`]/g, "'");

  /* ---------------------------------------------------------------- counts */

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value);
  };

  setText("headerFormulaCount", totalFormulas);
  setText("heroFormulaCount", totalFormulas);
  setText("statChapters", chapters.length);
  setText("statFormulas", totalFormulas);
  setText("statExamples", totalFormulas);
  setText("atlasTitleCount", totalFormulas);
  setText("footerFormulaCount", totalFormulas);
  setText("footerChapterCount", chapters.length);
  setText("year", new Date().getFullYear());

  /* ------------------------------------------------------------- DOM handles */

  const heroFormulaEl = $("#heroFormula");
  const chapterMapEl = $("#chapterMap");
  const chaptersContainer = $("#chaptersContainer");
  const tocList = $("#tocList");
  const toc = $("#toc");
  const tocToggle = $("#tocToggle");
  const tocClose = $("#tocClose");
  const tocBackdrop = $("#tocBackdrop");
  const searchInput = $("#searchInput");
  const resultCount = $("#resultCount");
  const clearSearch = $("#clearSearch");
  const emptyState = $("#emptyState");
  const emptyClear = $("#emptyClear");
  const atlasToolbar = $("#atlasToolbar");
  const atlasEnd = $("#atlasEnd");
  const progressBar = $("#progressBar");
  const toTop = $("#toTop");
  const siteHeader = $(".site-header");
  const siteFooter = $(".site-footer");

  /* --------------------------------------------------------------- KaTeX */

  const hasKatex = typeof window.katex !== "undefined" && typeof window.katex.render === "function";

  function renderTex(el, latex, displayMode) {
    if (!el) return;
    if (!hasKatex) {
      el.textContent = latex;
      return;
    }
    try {
      window.katex.render(latex, el, {
        displayMode: Boolean(displayMode),
        throwOnError: false,
        strict: "ignore",
        trust: false
      });
    } catch (error) {
      el.textContent = latex;
      console.error("KaTeX render error:", error);
    }
  }

  if (heroFormulaEl) {
    renderTex(heroFormulaEl, "\\int_a^b f'(x)\\,dx = f(b) - f(a)", true);
  }

  if (!chapters.length) {
    if (chaptersContainer) {
      chaptersContainer.innerHTML =
        '<div class="empty-state"><h3>The chapter data could not be loaded.</h3><p>Make sure the files in <code>assets/data/</code> are present next to <code>index.html</code>, then reload the page.</p></div>';
    }
    return;
  }

  /* ------------------------------------------------------------ chapter map */

  chapterMapEl.innerHTML = chapters
    .map((chapter, index) => {
      const number = index + 1;
      const count = chapter.formulas.length;
      return `
        <a class="chapter-tile" href="#ch-${number}" data-tone="${(index % 3) + 1}" aria-label="Chapter ${number}: ${esc(chapter.title)} — ${count} formulas">
          <span class="tile-top">
            <span class="tile-num">${pad2(number)}</span>
            <span class="tile-count">${count} formulas</span>
          </span>
          <span class="tile-title">${esc(chapter.title)}</span>
          <span class="tile-blurb">${esc(CHAPTER_BLURBS[chapter.id] || chapter.intro)}</span>
          <span class="tile-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </span>
        </a>`;
    })
    .join("");

  /* ----------------------------------------------------------------- TOC */

  tocList.innerHTML = chapters
    .map((chapter, index) => {
      const number = index + 1;
      const count = chapter.formulas.length;
      return `
        <li class="toc-item" data-chapter="${number}">
          <a class="toc-link" href="#ch-${number}" data-target="ch-${number}">
            <span class="toc-num" aria-hidden="true">${pad2(number)}</span>
            <span class="toc-label">${esc(chapter.title)}</span>
            <span class="toc-count" title="${count} formulas">${count}</span>
          </a>
        </li>`;
    })
    .join("");

  const tocLinks = $$(".toc-link", tocList);
  const tocItems = $$(".toc-item", tocList);

  /* --------------------------------------------------------------- diagrams */
  // Hand-plotted SVG figures attached to selected formulas. Each entry is
  // keyed by formula number ("chapter.index") and returns a caption + SVG.
  // Figures are decorative (aria-hidden); the caption explains how to read it.

  const DC = {
    acc: "#d8502b",
    blue: "#2848c7",
    teal: "#0e7b6c",
    gold: "#c98a1b",
    ink: "#162033",
    mute: "#667085",
    grid: "#e6ddcb",
    axis: "#b3a888"
  };

  const dTxt = (x, y, s, o = {}) =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 13}" fill="${o.f || DC.mute}"${o.serif === false ? ' font-family="DM Sans, sans-serif"' : ' font-family="Newsreader, Georgia, serif" font-style="italic"'}>${s}</text>`;

  function rawSVG(inner) {
    return `<svg class="diagram-svg" viewBox="0 0 560 215" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
  }

  function plotSVG(x0, x1, y0, y1, draw, xt, yt) {
    const W = 560, H = 215, L = 44, R = 16, T = 14, B = 30;
    const X = (v) => L + ((v - x0) / (x1 - x0)) * (W - L - R);
    const Y = (v) => H - B - ((v - y0) / (y1 - y0)) * (H - T - B);
    const sx = (W - L - R) / (x1 - x0);
    const sy = (H - T - B) / (y1 - y0);
    const fmt = (v) => String(Math.round(v * 100) / 100).replace("-", "−");
    const ticks = (arr, a, b) => arr || [0, 1, 2, 3, 4].map((i) => a + (i * (b - a)) / 4);

    let g = "";
    ticks(xt, x0, x1).forEach((v) => {
      g += `<line x1="${X(v).toFixed(1)}" y1="${T}" x2="${X(v).toFixed(1)}" y2="${H - B}" stroke="${DC.grid}" stroke-width="1"/>`;
      g += dTxt(X(v), H - 11, fmt(v), { s: 11, serif: false });
    });
    ticks(yt, y0, y1).forEach((v) => {
      g += `<line x1="${L}" y1="${Y(v).toFixed(1)}" x2="${W - R}" y2="${Y(v).toFixed(1)}" stroke="${DC.grid}" stroke-width="1"/>`;
      g += dTxt(L - 7, Y(v) + 4, fmt(v), { s: 11, serif: false, a: "end" });
    });
    const zx = Math.min(Math.max(0, x0), x1);
    const zy = Math.min(Math.max(0, y0), y1);
    g += `<line x1="${L}" y1="${Y(zy).toFixed(1)}" x2="${W - R}" y2="${Y(zy).toFixed(1)}" stroke="${DC.axis}" stroke-width="1.6"/>`;
    g += `<line x1="${X(zx).toFixed(1)}" y1="${T}" x2="${X(zx).toFixed(1)}" y2="${H - B}" stroke="${DC.axis}" stroke-width="1.6"/>`;

    const yPad = (y1 - y0) * 0.25;
    const path = (fn, a = x0, b = x1, n = 220) => {
      let d = "";
      let pen = false;
      for (let i = 0; i <= n; i += 1) {
        const xv = a + ((b - a) * i) / n;
        const yv = fn(xv);
        if (!Number.isFinite(yv) || yv < y0 - yPad || yv > y1 + yPad) { pen = false; continue; }
        d += `${pen ? "L" : "M"}${X(xv).toFixed(1)} ${Y(yv).toFixed(1)} `;
        pen = true;
      }
      return d;
    };
    const param = (fn, a, b, n = 160) => {
      let d = "";
      for (let i = 0; i <= n; i += 1) {
        const [xv, yv] = fn(a + ((b - a) * i) / n);
        if (!Number.isFinite(xv) || !Number.isFinite(yv)) continue;
        d += `${i === 0 ? "M" : "L"}${X(xv).toFixed(1)} ${Y(yv).toFixed(1)} `;
      }
      return d;
    };
    const area = (fn, a, b, base) => {
      const yb = base !== undefined ? base : zy;
      let d = `M${X(a).toFixed(1)} ${Y(yb).toFixed(1)} `;
      const n = 90;
      for (let i = 0; i <= n; i += 1) {
        const xv = a + ((b - a) * i) / n;
        d += `L${X(xv).toFixed(1)} ${Y(fn(xv)).toFixed(1)} `;
      }
      return d + `L${X(b).toFixed(1)} ${Y(yb).toFixed(1)} Z`;
    };
    const dash = (d) => (d ? ` stroke-dasharray="${d}"` : "");

    const C = {
      X, Y, path, param, area,
      P: (d, c, w = 2.4, dsh = "", op = 1) =>
        `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${dash(dsh)} opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`,
      FILL: (d, c, op = 0.18) => `<path d="${d}" fill="${c}" fill-opacity="${op}" stroke="none"/>`,
      LN: (a, b, c, d2, col, w = 2, dsh = "") =>
        `<line x1="${X(a).toFixed(1)}" y1="${Y(b).toFixed(1)}" x2="${X(c).toFixed(1)}" y2="${Y(d2).toFixed(1)}" stroke="${col}" stroke-width="${w}"${dash(dsh)} stroke-linecap="round"/>`,
      DOT: (a, b, r = 4.2, f = DC.acc) =>
        `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${r}" fill="${f}" stroke="#fffdf8" stroke-width="1.6"/>`,
      OPEN: (a, b, r = 5.2, c = DC.acc) =>
        `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="${r}" fill="#fffdf8" stroke="${c}" stroke-width="2.2"/>`,
      T: (a, b, s, o) => dTxt(X(a), Y(b), s, o),
      ARW: (a, b, vx, vy, c, w = 2, len = 17) => {
        const px = X(a), py = Y(b);
        let dx = vx * sx, dy = -vy * sy;
        const m = Math.hypot(dx, dy) || 1;
        dx /= m; dy /= m;
        const ex = px + dx * len, ey = py + dy * len;
        const qx = -dy, qy = dx;
        return `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)} L${(ex - dx * 7 + qx * 3.2).toFixed(1)} ${(ey - dy * 7 + qy * 3.2).toFixed(1)} L${(ex - dx * 7 - qx * 3.2).toFixed(1)} ${(ey - dy * 7 - qy * 3.2).toFixed(1)} Z" fill="${c}"/>`;
      },
      SEG: (a, b, m, c, op = 0.55) => {
        const px = X(a), py = Y(b);
        const ang = Math.atan2(-m * sy, sx);
        const hx = Math.cos(ang) * 8, hy = Math.sin(ang) * 8;
        return `<line x1="${(px - hx).toFixed(1)}" y1="${(py - hy).toFixed(1)}" x2="${(px + hx).toFixed(1)}" y2="${(py + hy).toFixed(1)}" stroke="${c}" stroke-width="1.7" opacity="${op}" stroke-linecap="round"/>`;
      }
    };

    return rawSVG(g + draw(C));
  }

  const between = (C, f, g2, a, b) => {
    let d = "";
    const n = 70;
    for (let i = 0; i <= n; i += 1) {
      const xv = a + ((b - a) * i) / n;
      d += `${i === 0 ? "M" : "L"}${C.X(xv).toFixed(1)} ${C.Y(f(xv)).toFixed(1)} `;
    }
    for (let i = n; i >= 0; i -= 1) {
      const xv = a + ((b - a) * i) / n;
      d += `L${C.X(xv).toFixed(1)} ${C.Y(g2(xv)).toFixed(1)} `;
    }
    return d + "Z";
  };

  const DIAGRAMS = {
    /* ---------------- Chapter 1: prerequisites ---------------- */
    "1.1": () => ({
      caption: "Slope is rise over run: slide Δx = 4 along the line and you climb Δy = 8, so m = Δy/Δx = 2.",
      svg: plotSVG(-1, 8, -2, 16, (C) => [
        C.P(C.path((x) => 2 * x + 1, -0.8, 7.4), DC.blue, 2.6),
        C.LN(6, 5, 6, 13, DC.gold, 2, "5 4"),
        C.LN(2, 5, 6, 5, DC.gold, 2, "5 4"),
        C.DOT(2, 5, 4.4, DC.acc), C.DOT(6, 13, 4.4, DC.acc),
        C.T(4, 3.6, "Δx = 4"), C.T(6.7, 9, "Δy = 8", { a: "left" }),
        C.T(2, 6.6, "(2, 5)", { a: "end" }), C.T(6, 14.6, "(6, 13)"),
        C.T(0.4, 15.2, "m = 2", { f: DC.acc, s: 15 })
      ].join(""), [0, 2, 4, 6, 8], [0, 5, 10, 15])
    }),
    "1.5": () => {
      const cx = 270, cy = 106, r = 78, th = (52 * Math.PI) / 180;
      const px = cx + r * Math.cos(th), py = cy - r * Math.sin(th);
      const arc = `M ${cx + 26} ${cy} A 26 26 0 0 0 ${(cx + 26 * Math.cos(th)).toFixed(1)} ${(cy - 26 * Math.sin(th)).toFixed(1)}`;
      return {
        caption: "On the unit circle, the point at angle θ is (cos θ, sin θ) — every trig identity is just this picture.",
        svg: rawSVG(`
          <line x1="60" y1="${cy}" x2="500" y2="${cy}" stroke="${DC.axis}" stroke-width="1.6"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="198" stroke="${DC.axis}" stroke-width="1.6"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${DC.blue}" fill-opacity="0.07" stroke="${DC.blue}" stroke-width="2.2"/>
          <path d="${arc}" fill="none" stroke="${DC.acc}" stroke-width="2.2"/>
          <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${DC.acc}" stroke-width="2.6"/>
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${DC.teal}" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${cx}" y2="${py.toFixed(1)}" stroke="${DC.gold}" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="${cx}" cy="${cy}" r="4.4" fill="${DC.acc}" stroke="#fffdf8" stroke-width="1.6"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.4" fill="${DC.acc}" stroke="#fffdf8" stroke-width="1.6"/>
          ${dTxt(cx + 44, cy + 20, "θ", { f: DC.acc, s: 17 })}
          ${dTxt((cx + px) / 2, cy + 22, "cos θ", { f: DC.teal, s: 15 })}
          ${dTxt(px + 30, (cy + py) / 2, "sin θ", { f: DC.gold, s: 15 })}
          ${dTxt(px + 14, py - 12, "(cos θ, sin θ)", { f: DC.ink, s: 15, a: "left" })}
          ${dTxt(cx + r + 10, cy - 4, "1", { f: DC.blue, s: 14, a: "left" })}
          ${dTxt(cx + 8, 24, "1", { f: DC.blue, s: 14, a: "left" })}`)
      };
    },

    /* ---------------- Chapter 2: limits ---------------- */
    "2.2": () => ({
      caption: "Jump discontinuity: the left-hand limit is 2, the right-hand limit is −1 — since they differ, the two-sided limit does not exist.",
      svg: plotSVG(-3, 3, -3, 3.6, (C) => [
        C.LN(0, -2.8, 0, 3.4, DC.axis, 1.6, "5 4"),
        C.P(C.path((x) => 2 + 0.35 * x, -3, 0), DC.blue, 2.6),
        C.P(C.path((x) => -1 + 0.45 * x, 0, 3), DC.acc, 2.6),
        C.OPEN(0, 2), C.DOT(0, -1),
        C.T(-1.5, 2.7, "limit from left = 2", { f: DC.blue }),
        C.T(1.6, -1.9, "from right = −1", { f: DC.acc }),
        C.T(0.25, 3.3, "x = 0", { a: "left", s: 12 })
      ].join(""), [-3, -2, -1, 0, 1, 2, 3], [-2, -1, 0, 1, 2, 3])
    }),
    "2.7": () => ({
      caption: "1/x blows up at the vertical asymptote x = 0 and settles onto the horizontal asymptote y = 0.",
      svg: plotSVG(-4, 4, -3, 3, (C) => [
        C.LN(0, -2.9, 0, 2.9, DC.acc, 1.8, "6 4"),
        C.P(C.path((x) => 1 / x), DC.blue, 2.6),
        C.T(0.2, 2.75, "vertical asymptote x = 0", { f: DC.acc, a: "left", s: 14 }),
        C.T(2.4, 0.45, "horizontal asymptote y = 0", { f: DC.teal, a: "left", s: 14 }),
        C.T(-3.4, 1.6, "y = 1/x", { f: DC.blue, s: 16 })
      ].join(""), [-4, -2, 0, 2, 4], [-2, -1, 0, 1, 2])
    }),
    "2.9": () => ({
      caption: "Intermediate Value Theorem: f goes from −1 at x = 0 to 1 at x = 2, so it must cross y = 0 somewhere between — here at x = √2.",
      svg: plotSVG(-0.4, 3, -1.6, 3.4, (C) => [
        C.P(C.path((x) => x * x - 1, 0, 2.05), DC.blue, 2.6),
        C.LN(0, 0, 2, 0, DC.gold, 2.2, "6 4"),
        C.LN(1.414, -1.4, 1.414, 3.2, DC.teal, 1.6, "5 4"),
        C.DOT(0, -1), C.DOT(2, 3), C.DOT(1.414, 0, 5, DC.teal),
        C.T(0, -1.55, "a", { s: 15 }), C.T(2, 3.25, "b", { s: 15 }),
        C.T(1.6, 0.55, "c", { f: DC.teal, s: 16 }),
        C.T(0.7, 1.1, "y = f(x)", { f: DC.blue, s: 15 })
      ].join(""), [0, 1, 2, 3], [-1, 0, 1, 2, 3])
    }),

    /* ---------------- Chapter 3: derivatives ---------------- */
    "3.1": () => {
      const f = (x) => x * x;
      return {
        caption: "Secant slopes through P and a nearby point Q steepen toward the tangent slope as Q → P. The derivative is that limiting slope.",
        svg: plotSVG(-0.3, 2.7, -0.6, 6.2, (C) => {
          const P = [1, 1];
          let s = "";
          s += C.P(C.path(f, -0.25, 2.45), DC.blue, 2.6);
          [0.9, 0.45, 0.18].forEach((h, i) => {
            const m = (f(1 + h) - 1) / h;
            s += C.LN(-0.28, 1 - m * 1.28, 2.66, 1 + m * 1.66, DC.gold, 1.6 + i * 0.3, i === 2 ? "" : "5 4", );
            s += C.DOT(1 + h, f(1 + h), 3.4, DC.gold);
          });
          s += C.LN(-0.28, -1.56, 2.66, 4.32, DC.teal, 2.8);
          s += C.DOT(P[0], P[1], 5, DC.acc);
          s += C.T(1, 0.25, "P", { f: DC.acc, s: 16 });
          s += C.T(2.15, 3.1, "tangent: slope 2", { f: DC.teal, s: 14, a: "left" });
          s += C.T(1.85, 5.5, "secants flatten onto it", { f: DC.gold, s: 14 });
          s += C.T(0.35, 2.6, "y = x²", { f: DC.blue, s: 15 });
          return s;
        }, [0, 1, 2], [0, 2, 4, 6])
      };
    },
    "3.7": () => ({
      caption: "Chain rule as a pipeline: x feeds g, producing u; u feeds f, producing y. Rate of change multiplies along the chain.",
      svg: rawSVG(`
        <rect x="52" y="62" width="118" height="56" rx="13" fill="${DC.blue}" fill-opacity="0.1" stroke="${DC.blue}" stroke-width="2"/>
        <rect x="216" y="62" width="140" height="56" rx="13" fill="${DC.teal}" fill-opacity="0.1" stroke="${DC.teal}" stroke-width="2"/>
        <rect x="402" y="62" width="118" height="56" rx="13" fill="${DC.acc}" fill-opacity="0.1" stroke="${DC.acc}" stroke-width="2"/>
        <line x1="172" y1="90" x2="212" y2="90" stroke="${DC.ink}" stroke-width="2.4"/>
        <path d="M212 90 L201 84 L201 96 Z" fill="${DC.ink}"/>
        <line x1="358" y1="90" x2="398" y2="90" stroke="${DC.ink}" stroke-width="2.4"/>
        <path d="M398 90 L387 84 L387 96 Z" fill="${DC.ink}"/>
        ${dTxt(111, 98, "x", { s: 22, f: DC.ink })}
        ${dTxt(286, 98, "u = g(x)", { s: 20, f: DC.ink })}
        ${dTxt(461, 98, "y = f(u)", { s: 20, f: DC.ink })}
        ${dTxt(192, 74, "g′(x)", { s: 16, f: DC.teal })}
        ${dTxt(378, 74, "f′(u)", { s: 16, f: DC.acc })}
        ${dTxt(280, 160, "dy/dx = f′(u) · g′(x)", { s: 19, f: DC.ink })}
        ${dTxt(280, 42, "inside first, outside second — then multiply the rates", { s: 14 })}`)
    }),
    "3.9": () => ({
      caption: "On x² + y² = 25 there is no y = f(x), but differentiating both sides still gives the tangent slope at (3, 4): −3/4.",
      svg: plotSVG(-5.6, 5.6, -3.4, 5.6, (C) => [
        C.P(C.path((x) => Math.sqrt(Math.max(0, 25 - x * x)), -5, 5), DC.blue, 2.6),
        C.P(C.path((x) => -Math.sqrt(Math.max(0, 25 - x * x)), -5, 5), DC.blue, 2.6),
        C.LN(0.4, 5.95, 5.6, 2.07, DC.acc, 2.4),
        C.DOT(3, 4, 5, DC.acc),
        C.T(3, 4.75, "(3, 4)", { f: DC.acc, s: 15 }),
        C.T(-3.4, 4.6, "x² + y² = 25", { f: DC.blue, s: 16 }),
        C.T(4.7, 3.1, "tangent slope −3/4", { f: DC.acc, s: 13, a: "left" })
      ].join(""), [-5, 0, 5], [-3, 0, 3, 5])
    }),

    /* ---------------- Chapter 4: elementary derivatives ---------------- */
    "4.3": () => ({
      caption: "Both famous slopes equal 1: eˣ at x = 0 and ln x at x = 1. Every other point's slope is just the function's own value (or its reciprocal).",
      svg: plotSVG(-1.6, 2.4, -1.2, 4.6, (C) => [
        C.P(C.path((x) => Math.exp(x), -1.55, 1.55), DC.acc, 2.6),
        C.P(C.path((x) => Math.log(x), 0.06, 2.35), DC.blue, 2.6),
        C.LN(-1.5, -0.5, 1.1, 2.1, DC.teal, 2, "6 4"),
        C.LN(0.15, -0.85, 2.3, 1.3, DC.gold, 2, "6 4"),
        C.DOT(0, 1), C.DOT(1, 0, 4.2, DC.blue),
        C.T(0.9, 3.6, "eˣ", { f: DC.acc, s: 18 }),
        C.T(1.9, -0.7, "ln x", { f: DC.blue, s: 17 }),
        C.T(-1.15, 0.55, "slope 1", { f: DC.teal, s: 13 }),
        C.T(1.55, 0.5, "slope 1", { f: DC.gold, s: 13 })
      ].join(""), [-1, 0, 1, 2], [-1, 0, 1, 2, 3, 4])
    }),
    "4.7": () => ({
      caption: "An inverse function is the reflection across y = x: swap the coordinates. The slopes at reflected points are reciprocals.",
      svg: plotSVG(-0.3, 4.3, -0.3, 4.3, (C) => [
        C.LN(0, 0, 4.2, 4.2, DC.axis, 1.8, "6 4"),
        C.P(C.path((x) => x * x, 0, 2.02), DC.blue, 2.6),
        C.P(C.path((x) => Math.sqrt(Math.max(0, x)), 0, 4.2), DC.teal, 2.6),
        C.LN(1.5, 2.25, 2.25, 1.5, DC.gold, 1.8, "4 3"),
        C.DOT(1.5, 2.25, 4.6, DC.acc), C.DOT(2.25, 1.5, 4.6, DC.acc),
        C.T(0.75, 3.5, "f(x) = x²", { f: DC.blue, s: 15 }),
        C.T(3.1, 0.85, "f⁻¹(x) = √x", { f: DC.teal, s: 15 }),
        C.T(3.55, 3.8, "y = x", { s: 14 }),
        C.T(1.15, 2.6, "", {})
      ].join(""), [0, 1, 2, 3, 4], [0, 1, 2, 3, 4])
    }),

    /* ---------------- Chapter 5: applications ---------------- */
    "5.2": () => ({
      caption: "Mean Value Theorem: the chord from a to b has the same slope as the tangent at some interior point c (here the midpoint).",
      svg: plotSVG(-0.3, 2.7, -0.4, 5.2, (C) => [
        C.P(C.path((x) => x * x, 0, 2.2), DC.blue, 2.6),
        C.LN(0, 0, 2, 4, DC.acc, 2.4, "7 5"),
        C.LN(0.5, 1, 1.5, 3, DC.teal, 3.2),
        C.LN(0, -0.3, 0, 4.6, DC.axis, 1.4, "4 4"),
        C.LN(2, 3.4, 2, 4.6, DC.axis, 1.4, "4 4"),
        C.DOT(0, 0), C.DOT(2, 4), C.DOT(1, 1, 5, DC.teal),
        C.T(0, -0.35, "a", { s: 15 }), C.T(2, 4.55, "b", { s: 15 }),
        C.T(1.25, 0.55, "c", { f: DC.teal, s: 16 }),
        C.T(1.55, 2.6, "parallel slopes", { f: DC.teal, s: 13, a: "left" })
      ].join(""), [0, 1, 2], [0, 1, 2, 3, 4, 5])
    }),
    "5.4": () => ({
      caption: "Sign of f″ tells the bend: curve bends down (concave down) where f″ < 0, up where f″ > 0, and flips at the inflection point.",
      svg: plotSVG(-3, 3, -3.4, 3.4, (C) => [
        C.P(C.path((x) => (x * x * x) / 3, -2.9, 2.9), DC.blue, 2.6),
        C.LN(-2.8, 0, 2.8, 0, DC.teal, 2.2, "6 4"),
        C.DOT(0, 0, 5, DC.acc),
        C.T(0, -0.85, "inflection", { f: DC.acc, s: 14 }),
        C.T(-1.9, 2.2, "concave down", { f: DC.blue, s: 15 }),
        C.T(1.7, -2.7, "concave up", { f: DC.blue, s: 15 }),
        C.T(1.1, 0.5, "tangent here is horizontal", { f: DC.teal, s: 12 })
      ].join(""), [-3, -2, -1, 0, 1, 2, 3], [-3, -2, -1, 0, 1, 2, 3])
    }),
    "5.9": () => ({
      caption: "Newton's method: follow the tangent line to the x-axis, repeat. Each landing point becomes the next guess — watch it snap onto √2.",
      svg: plotSVG(-0.6, 3.1, -1.6, 4.2, (C) => {
        const f = (x) => x * x - 2;
        const x0 = 2, x1 = 1.5, x2 = 17 / 12;
        const tan = (a) => C.LN(a - 0.55, f(a) - 2 * a * 0.55, a + 0.55, f(a) + 2 * a * 0.55, DC.gold, 2.2);
        return [
          C.P(C.path(f, -0.5, 2.6), DC.blue, 2.6),
          tan(x0), tan(x1),
          C.LN(1.414, -1.4, 1.414, 3.9, DC.teal, 1.5, "5 4"),
          C.DOT(x0, f(x0)), C.DOT(x1, f(x1), 4.2, DC.teal), C.DOT(x2, 0, 4.2, DC.teal), C.DOT(1.414, 0, 5.4, DC.acc),
          C.T(x0, 2.75, "x₀ = 2", { s: 14 }), C.T(x1 - 0.35, 0.75, "x₁", { f: DC.teal, s: 14 }),
          C.T(1.414, -0.85, "√2", { f: DC.acc, s: 15 }),
          C.T(0.55, 3.3, "y = x² − 2", { f: DC.blue, s: 15 })
        ].join("");
      }, [0, 1, 2, 3], [-1, 0, 1, 2, 3, 4])
    }),

    /* ---------------- Chapter 6: integration techniques ---------------- */
    "6.1": () => ({
      caption: "Antiderivatives undo derivatives: F(x) = ∫₀ˣ f(t) dt is the accumulated area under f, and F′ = f.",
      svg: plotSVG(-0.4, 3.6, -0.5, 2.7, (C) => [
        C.FILL(C.area((x) => Math.sin(x), 0, Math.PI, 0), DC.gold, 0.28),
        C.P(C.path((x) => Math.sin(x), 0, 3.5), DC.acc, 2.6),
        C.P(C.path((x) => 1 - Math.cos(x), 0, 3.5), DC.blue, 2.6),
        C.LN(Math.PI, -0.4, Math.PI, 2.5, DC.axis, 1.5, "5 4"),
        C.DOT(Math.PI, 2, 4.6, DC.blue),
        C.T(1.1, 1.5, "f(x) = sin x", { f: DC.acc, s: 15 }),
        C.T(2.5, 0.8, "F(x) = 1 − cos x", { f: DC.blue, s: 15 }),
        C.T(Math.PI, -0.45, "π", { s: 14 }),
        C.T(1.57, 0.45, "area = F(π) − F(0)", { f: DC.gold, s: 13 })
      ].join(""), [0, 1, 2, 3], [0, 1, 2])
    }),
    "6.5": () => {
      const O = [110, 176], Q = [215, 176], P = [215, 56];
      return {
        caption: "Trig substitution: draw the right triangle with hypotenuse x. Then sin θ, cos θ and tan θ read off the sides directly.",
        svg: rawSVG(`
          <polygon points="${O[0]},${O[1]} ${Q[0]},${Q[1]} ${P[0]},${P[1]}" fill="${DC.blue}" fill-opacity="0.08" stroke="${DC.blue}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M ${Q[0] - 18} ${Q[1]} L ${Q[0] - 18} ${Q[1] - 18} L ${Q[0]} ${Q[1] - 18}" fill="none" stroke="${DC.ink}" stroke-width="1.8"/>
          <path d="M ${O[0] + 34} ${O[1]} A 34 34 0 0 0 ${(O[0] + 34 * Math.cos(0.85)).toFixed(1)} ${(O[1] - 34 * Math.sin(0.85)).toFixed(1)}" fill="none" stroke="${DC.acc}" stroke-width="2.2"/>
          ${dTxt(O[0] + 48, O[1] - 8, "θ", { f: DC.acc, s: 17 })}
          ${dTxt(162, 196, "a", { f: DC.blue, s: 17 })}
          ${dTxt(238, 118, "√(x² − a²)", { f: DC.blue, s: 16, a: "left" })}
          ${dTxt(150, 108, "x", { f: DC.acc, s: 19 })}
          ${dTxt(330, 96, "sin θ = √(x² − a²) / x", { f: DC.ink, s: 16, a: "left" })}
          ${dTxt(330, 124, "cos θ = a / x", { f: DC.ink, s: 16, a: "left" })}
          ${dTxt(330, 152, "tan θ = √(x² − a²) / a", { f: DC.ink, s: 16, a: "left" })}`)
      };
    },
    "6.9": () => {
      const f = (x) => 0.8 + 0.18 * x * x;
      return {
        caption: "Trapezoidal rule: replace each arc by a chord and sum the trapezoid areas. Wider panels (large h) mean a cruder fit.",
        svg: plotSVG(-0.3, 4.4, 0, 4.1, (C) => {
          const trap = (a, b) =>
            `<polygon points="${C.X(a)},${C.Y(0)} ${C.X(a)},${C.Y(f(a))} ${C.X(b)},${C.Y(f(b))} ${C.X(b)},${C.Y(0)}" fill="${DC.gold}" fill-opacity="0.22" stroke="${DC.gold}" stroke-width="1.8"/>`;
          return [
            trap(0, 2), trap(2, 4),
            C.P(C.path(f, 0, 4.15), DC.acc, 2.6),
            C.DOT(0, f(0)), C.DOT(2, f(2)), C.DOT(4, f(4)),
            C.T(1, 0.45, "h = 2", { f: DC.gold, s: 14 }),
            C.T(3, 0.45, "h = 2", { f: DC.gold, s: 14 }),
            C.T(2.1, 3.2, "y = f(x)", { f: DC.acc, s: 15 })
          ].join("");
        }, [0, 1, 2, 3, 4], [0, 1, 2, 3, 4])
      };
    },

    /* ---------------- Chapter 7: definite integrals ---------------- */
    "7.1": () => {
      const f = (x) => 0.7 + 0.35 * x + 0.08 * x * x;
      return {
        caption: "Fundamental Theorem: the net area F(b) − F(a) under the curve is exactly the change in any antiderivative between a and b.",
        svg: plotSVG(-0.3, 4.2, 0, 3.3, (C) => [
          C.FILL(C.area(f, 1, 3.5, 0), DC.gold, 0.3),
          C.P(C.path(f, 0, 4.05), DC.blue, 2.6),
          C.LN(1, 0, 1, f(1), DC.teal, 1.8, "5 4"),
          C.LN(3.5, 0, 3.5, f(3.5), DC.teal, 1.8, "5 4"),
          C.DOT(1, f(1), 4.4, DC.teal), C.DOT(3.5, f(3.5), 4.4, DC.teal),
          C.T(1, f(1) + 0.45, "a", { f: DC.teal, s: 16 }),
          C.T(3.5, f(3.5) + 0.45, "b", { f: DC.teal, s: 16 }),
          C.T(2.25, 1.15, "F(b) − F(a)", { f: DC.gold, s: 16 })
        ].join(""), [0, 1, 2, 3, 4], [0, 1, 2, 3])
      };
    },
    "7.4": () => {
      const top = (x) => 2.1 - 0.16 * x * x;
      const bot = (x) => 0.35 + 0.22 * x;
      return {
        caption: "Area between curves: integrate top minus bottom. The lens-shaped region is where the two graphs enclose area.",
        svg: plotSVG(-0.3, 4.2, 0, 2.6, (C) => [
          C.FILL(between(C, top, bot, 0.45, 2.95), DC.gold, 0.3),
          C.P(C.path(top, 0, 3.6), DC.blue, 2.6),
          C.P(C.path(bot, 0, 4), DC.acc, 2.6),
          C.DOT(0.45, top(0.45), 4, DC.teal), C.DOT(0.45, bot(0.45), 4, DC.teal),
          C.DOT(2.95, top(2.95), 4, DC.teal), C.DOT(2.95, bot(2.95), 4, DC.teal),
          C.T(1.7, 2.15, "top f(x)", { f: DC.blue, s: 14 }),
          C.T(2.9, 0.45, "bottom g(x)", { f: DC.acc, s: 14 }),
          C.T(1.7, 1.05, "area = ∫ (f − g) dx", { f: DC.gold, s: 14 })
        ].join(""), [0, 1, 2, 3, 4], [0, 1, 2])
      };
    },
    "7.5": () => {
      const R = (x) => 1.55 + 0.35 * Math.sin(x * 0.9);
      const r = (x) => 0.62 + 0.12 * Math.sin(x * 0.9);
      return {
        caption: "Washers: rotate the strip between the curves around the axis. Each slice is a washer of outer radius R and inner radius r.",
        svg: plotSVG(-0.3, 6.2, -0.35, 2.3, (C) => [
          C.FILL(between(C, R, r, 0.3, 5.8), DC.gold, 0.3),
          C.P(C.path(R, 0.2, 5.9), DC.acc, 2.6),
          C.P(C.path(r, 0.2, 5.9), DC.blue, 2.6),
          C.LN(3.3, r(3.3), 3.3, R(3.3), DC.teal, 4),
          C.ARW(3.3, 0, 0, 1, DC.teal, 2, 20),
          C.T(3.55, R(3.3) + 0.18, "R", { f: DC.teal, s: 16, a: "left" }),
          C.T(3.55, r(3.3) - 0.25, "r", { f: DC.blue, s: 16, a: "left" }),
          C.T(1.2, 0.45, "axis of rotation", { s: 13 }),
          C.T(3.3, -0.32, "Δx", { f: DC.teal, s: 14 })
        ].join(""), [0, 2, 4, 6], [0, 1, 2])
      };
    },
    "7.7": () => {
      const f = (x) => 1 + 0.5 * x + 0.3 * Math.sin(2 * x);
      return {
        caption: "Arc length: chop the curve into tiny straight pieces. Each piece has length √(1 + (f′)²) Δx — the chord approximates the curve.",
        svg: plotSVG(-0.3, 4.4, 0, 3.6, (C) => {
          let s = C.P(C.path(f, 0, 4.2), DC.blue, 2.6);
          const pts = [0, 0.8, 1.6, 2.4, 3.2, 4];
          let chord = "";
          pts.forEach((xv, i) => { chord += `${i === 0 ? "M" : "L"}${C.X(xv).toFixed(1)} ${C.Y(f(xv)).toFixed(1)} `; });
          s += C.P(chord, DC.gold, 2.2, "7 5");
          pts.forEach((xv) => { s += C.DOT(xv, f(xv), 3.6, DC.acc); });
          s += C.T(1.2, 2.9, "Δs", { f: DC.gold, s: 17 });
          s += C.T(2.9, 1.1, "curve length L = ∫ √(1 + (f′)²) dx", { s: 13 });
          return s;
        }, [0, 1, 2, 3, 4], [0, 1, 2, 3])
      };
    },

    /* ---------------- Chapter 8: series ---------------- */
    "8.2": () => ({
      caption: "Partial sums of a geometric series climb toward a/(1 − r): each new bar adds rⁿ and the total converges when |r| < 1.",
      svg: plotSVG(-0.4, 6.6, 0, 2.4, (C) => {
        let s = "";
        for (let n = 1; n <= 6; n += 1) {
          const hgt = 2 * (1 - Math.pow(0.5, n));
          const xa = 0.4 + (n - 1) * 1.02;
          s += `<rect x="${C.X(xa).toFixed(1)}" y="${C.Y(hgt).toFixed(1)}" width="${(C.X(xa + 0.62) - C.X(xa)).toFixed(1)}" height="${(C.Y(0) - C.Y(hgt)).toFixed(1)}" rx="4" fill="${DC.blue}" fill-opacity="${0.16 + n * 0.09}" stroke="${DC.blue}" stroke-width="1.6"/>`;
          s += C.DOT(xa + 0.31, hgt, 3.4, DC.acc);
          s += C.T(xa + 0.31, -0.28, `S${n}`, { s: 13 });
        }
        s += C.LN(0.1, 2, 6.4, 2, DC.acc, 2, "7 5");
        s += C.T(3.4, 2.22, "limit a/(1 − r) = 2", { f: DC.acc, s: 14 });
        return s;
      }, [0, 1, 2, 3, 4, 5, 6], [0, 0.5, 1, 1.5, 2])
    }),
    "8.8": () => ({
      caption: "A power series converges on an interval around its centre c. Inside |x − c| < R it always converges; outside it always diverges.",
      svg: plotSVG(-1.8, 6.4, -0.7, 1.7, (C) => [
        C.LN(-1.8, 0.45, -1, 0.45, DC.acc, 3.4),
        C.LN(5, 0.45, 6.4, 0.45, DC.acc, 3.4),
        C.LN(-1, 0.45, 5, 0.45, DC.teal, 3.4),
        C.OPEN(-1, 0.45, 6, DC.acc), C.OPEN(5, 0.45, 6, DC.acc),
        C.DOT(2, 0.45, 5, DC.ink),
        C.T(2, 1.15, "converges: |x − 2| < 3", { f: DC.teal, s: 14 }),
        C.T(-1.45, 1.05, "diverges", { f: DC.acc, s: 13 }),
        C.T(5.7, 1.05, "diverges", { f: DC.acc, s: 13 }),
        C.T(2, -0.25, "centre c = 2", { s: 13 }),
        C.T(-1, -0.3, "c − R", { s: 12 }), C.T(5, -0.3, "c + R", { s: 12 })
      ].join(""), [-1, 0, 1, 2, 3, 4, 5, 6], [0, 1])
    }),
    "8.9": () => ({
      caption: "Taylor polynomials hug eˣ near 0. Adding terms (degree 1 → 3 → 5) keeps the approximation accurate over a wider stretch.",
      svg: plotSVG(-1.7, 2.1, -0.6, 5.2, (C) => [
        C.P(C.path((x) => Math.exp(x), -1.65, 2), DC.blue, 2.8),
        C.P(C.path((x) => 1 + x + (x * x) / 2 + (x ** 3) / 6, -1.65, 1.95), DC.teal, 2.2, "6 4"),
        C.P(C.path((x) => 1 + x, -1.65, 2), DC.gold, 2, "3 4"),
        C.T(1.35, 4.4, "eˣ", { f: DC.blue, s: 17 }),
        C.T(1.45, 3.1, "degree 3", { f: DC.teal, s: 13 }),
        C.T(1.5, 2.2, "degree 1", { f: DC.gold, s: 13 }),
        C.T(0, -0.55, "matches at x = 0", { s: 12 })
      ].join(""), [-1, 0, 1, 2], [0, 1, 2, 3, 4, 5])
    }),

    /* ---------------- Chapter 9: parametric & polar ---------------- */
    "9.1": () => ({
      caption: "A parametric curve is position over time: (x(t), y(t)) traces the path, and the velocity vector (dx/dt, dy/dt) points along it.",
      svg: plotSVG(-2.7, 2.7, -1.5, 1.5, (C) => {
        const t0 = 0.8;
        const px = 2 * Math.cos(t0), py = Math.sin(t0);
        return [
          C.P(C.param((t) => [2 * Math.cos(t), Math.sin(t)], 0, 2 * Math.PI), DC.blue, 2.6),
          C.LN(px, 0, px, py, DC.gold, 1.8, "5 4"),
          C.LN(0, py, px, py, DC.teal, 1.8, "5 4"),
          C.DOT(px, py, 5, DC.acc),
          C.ARW(px, py, -2 * Math.sin(t0), Math.cos(t0), DC.acc, 2.4, 30),
          C.T(px + 0.15, py + 0.42, "P(t)", { f: DC.acc, s: 15 }),
          C.T(px, -0.42, "x(t)", { f: DC.gold, s: 14 }),
          C.T(-2.1, 1.25, "y(t)", { f: DC.teal, s: 14 }),
          C.T(0.6, -1.25, "motion as t increases →", { s: 13 })
        ].join("");
      }, [-2, -1, 0, 1, 2], [-1, 0, 1])
    }),
    "9.3": () => {
      const cx = 240, cy = 108, u = 50;
      const th = (38 * Math.PI) / 180, rr = 1.7 * u;
      const px = cx + rr * Math.cos(th), py = cy - rr * Math.sin(th);
      const rays = [0, 45, 90, 135, 180, 225, 270, 315]
        .map((deg) => {
          const a = (deg * Math.PI) / 180;
          return `<line x1="${cx}" y1="${cy}" x2="${(cx + 118 * Math.cos(a)).toFixed(1)}" y2="${(cy - 118 * Math.sin(a)).toFixed(1)}" stroke="${DC.grid}" stroke-width="1.4"/>`;
        })
        .join("");
      return {
        caption: "Polar point P(r, θ): step distance r from the origin along the ray at angle θ. Grid circles are constant r; rays are constant θ.",
        svg: rawSVG(`
          ${rays}
          <circle cx="${cx}" cy="${cy}" r="${u}" fill="none" stroke="${DC.axis}" stroke-width="1.4"/>
          <circle cx="${cx}" cy="${cy}" r="${2 * u}" fill="none" stroke="${DC.axis}" stroke-width="1.4"/>
          <line x1="96" y1="${cy}" x2="384" y2="${cy}" stroke="${DC.axis}" stroke-width="1.6"/>
          <line x1="${cx}" y1="214" x2="${cx}" y2="4" stroke="${DC.axis}" stroke-width="1.6"/>
          <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${DC.acc}" stroke-width="2.6"/>
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${DC.teal}" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${cx}" y2="${py.toFixed(1)}" stroke="${DC.gold}" stroke-width="2" stroke-dasharray="5 4"/>
          <path d="M ${cx + 30} ${cy} A 30 30 0 0 0 ${(cx + 30 * Math.cos(th)).toFixed(1)} ${(cy - 30 * Math.sin(th)).toFixed(1)}" fill="none" stroke="${DC.acc}" stroke-width="2.2"/>
          <circle cx="${cx}" cy="${cy}" r="4.2" fill="${DC.acc}" stroke="#fffdf8" stroke-width="1.6"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.6" fill="${DC.acc}" stroke="#fffdf8" stroke-width="1.6"/>
          ${dTxt(cx + 46, cy - 8, "θ", { f: DC.acc, s: 17 })}
          ${dTxt((cx + px) / 2 + 6, (cy + py) / 2 - 10, "r", { f: DC.acc, s: 17 })}
          ${dTxt(px + 12, py - 8, "P(r, θ)", { f: DC.ink, s: 16, a: "left" })}
          ${dTxt(430, 96, "polar grid:", { s: 14, f: DC.ink, a: "left" })}
          ${dTxt(430, 122, "circles r = const,", { s: 13, a: "left" })}
          ${dTxt(430, 144, "rays θ = const", { s: 13, a: "left" })}`)
      };
    },
    "9.9": () => {
      const c = Math.PI / 2;
      return {
        caption: "Curvature κ = 1/ρ measures how tightly the curve bends. At the peak of sin x it matches the osculating circle of radius 1.",
        svg: plotSVG(-3.2, 3.2, -1.15, 1.35, (C) => [
          C.P(C.path((x) => Math.sin(x), -3.1, 3.1), DC.blue, 2.6),
          C.P(C.param((t) => [c + Math.cos(t), Math.sin(t)], 0, 2 * Math.PI), DC.gold, 2.4),
          C.DOT(c, 1, 5, DC.acc), C.DOT(c, 0, 4, DC.teal),
          C.LN(c, 0, c, 1, DC.teal, 1.8, "5 4"),
          C.T(c, 1.28, "point of curvature", { f: DC.acc, s: 13 }),
          C.T(c + 0.35, 0.42, "ρ = 1/κ", { f: DC.teal, s: 14, a: "left" }),
          C.T(-2.4, 0.75, "y = sin x", { f: DC.blue, s: 15 })
        ].join(""), [-3, -2, -1, 0, 1, 2, 3], [-1, 0, 1])
      };
    },

    /* ---------------- Chapter 10: multivariable ---------------- */
    "10.5": () => {
      const PX = 0.85, PY = 0.42;
      const ell = (C, k, col, w, dsh) => C.P(C.param((t) => [2.3 * k * Math.cos(t), 1.25 * k * Math.sin(t)], 0, 2 * Math.PI), col, w, dsh);
      return {
        caption: "∇f points straight uphill, perpendicular to the contours. The directional derivative Dᵤf is ∇f projected onto your direction u.",
        svg: plotSVG(-3, 3, -1.9, 1.9, (C) => [
          ell(C, 0.45, DC.grid, 1.6, ""), ell(C, 0.7, DC.axis, 1.8, ""), ell(C, 0.95, DC.axis, 1.8, ""),
          C.LN(PX - 0.55, PY - 1.05, PX + 0.55, PY + 1.05, DC.gold, 2, "6 4"),
          C.ARW(PX, PY, 1.5, 0.75, DC.teal, 2.6, 46),
          C.ARW(PX, PY, 1, -0.42, DC.acc, 2.2, 40),
          C.DOT(PX, PY, 5, DC.ink),
          C.T(PX + 1.5, PY + 0.75, "∇f", { f: DC.teal, s: 18 }),
          C.T(PX + 1.15, PY - 0.55, "u", { f: DC.acc, s: 16 }),
          C.T(-2.2, 1.45, "contours of f", { s: 13 }),
          C.T(PX - 0.75, PY + 1.35, "tangent", { f: DC.gold, s: 12 })
        ].join(""), [-2, -1, 0, 1, 2], [-1, 0, 1])
      };
    },
    "10.9": () => ({
      caption: "Lagrange multipliers: at the constrained optimum the f-contour just touches the constraint curve, so ∇f ∥ ∇g there.",
      svg: plotSVG(-2.6, 2.6, -1.7, 1.9, (C) => {
        const ell = (k) => C.param((t) => [2 * Math.sqrt(k) * Math.cos(t), Math.sqrt(k) * Math.sin(t)], 0, 2 * Math.PI);
        return [
          C.P(ell(0.3), DC.axis, 1.8),
          C.P(ell(0.8), DC.blue, 2.6),
          C.P(ell(1.5), DC.axis, 1.8),
          C.LN(-2.4, 4.4, 2.4, -0.4, DC.acc, 2.6),
          C.DOT(1.6, 0.4, 5.4, DC.acc),
          C.T(1.6, 0.85, "∇f ∥ ∇g", { f: DC.acc, s: 15 }),
          C.T(-1.7, 1.35, "constraint g(x,y) = c", { f: DC.acc, s: 13 }),
          C.T(-1.9, -1.35, "contours of f", { f: DC.blue, s: 13 })
        ].join("");
      }, [-2, -1, 0, 1, 2], [-1, 0, 1])
    }),

    /* ---------------- Chapter 11: multiple integrals ---------------- */
    "11.2": () => {
      const top = (x) => 2.3 - 0.2 * (x - 1) * (x - 1);
      return {
        caption: "A double integral over a general region slices it into vertical strips: inner limits run from the bottom curve to the top curve g(x).",
        svg: plotSVG(-0.3, 4.3, 0, 2.8, (C) => [
          C.FILL(C.area(top, 0.2, 3.9, 0), DC.gold, 0.26),
          C.P(C.path(top, 0.1, 4.1), DC.blue, 2.6),
          C.LN(2.25, 0, 2.25, top(2.25), DC.acc, 3.4),
          C.LN(2.05, 0, 2.45, 0, DC.teal, 2.6),
          C.T(2.6, top(2.25) + 0.28, "y from 0 to g(x)", { f: DC.acc, s: 13, a: "left" }),
          C.T(2.6, -0.33, "Δx", { f: DC.teal, s: 14 }),
          C.T(1.1, 1.9, "region D", { f: DC.gold, s: 15 })
        ].join(""), [0, 1, 2, 3, 4], [0, 1, 2])
      };
    },
    "11.4": () => {
      const cx = 205, cy = 178, R = 152;
      const pt = (r, deg) => {
        const a = (deg * Math.PI) / 180;
        return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
      };
      const [x1, y1] = pt(R, 0), [x2, y2] = pt(R, 48);
      const [ax1, ay1] = pt(92, 17), [ax2, ay2] = pt(116, 17);
      const [bx1, by1] = pt(116, 27), [bx2, by2] = pt(92, 27);
      const [mx, my] = pt(104, 22);
      return {
        caption: "Polar area element: a tiny wedge between radii r and r + Δr has area r Δr Δθ — the extra r is why polar integrals carry an r factor.",
        svg: rawSVG(`
          <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${DC.blue}" fill-opacity="0.09" stroke="${DC.blue}" stroke-width="2.2"/>
          <path d="M ${pt(62, 0)[0].toFixed(1)} ${cy} A 62 62 0 0 0 ${pt(62, 48)[0].toFixed(1)} ${pt(62, 48)[1].toFixed(1)}" fill="none" stroke="${DC.axis}" stroke-width="1.6" stroke-dasharray="5 4"/>
          <line x1="${cx}" y1="${cy}" x2="${pt(112, 17)[0].toFixed(1)}" y2="${pt(112, 17)[1].toFixed(1)}" stroke="${DC.teal}" stroke-width="2"/>
          <line x1="${cx}" y1="${cy}" x2="${pt(112, 27)[0].toFixed(1)}" y2="${pt(112, 27)[1].toFixed(1)}" stroke="${DC.teal}" stroke-width="2"/>
          <path d="M ${ax1.toFixed(1)} ${ay1.toFixed(1)} L ${ax2.toFixed(1)} ${ay2.toFixed(1)} A 116 116 0 0 0 ${bx1.toFixed(1)} ${by1.toFixed(1)} L ${bx2.toFixed(1)} ${by2.toFixed(1)} A 92 92 0 0 1 ${ax1.toFixed(1)} ${ay1.toFixed(1)} Z" fill="${DC.acc}" fill-opacity="0.4" stroke="${DC.acc}" stroke-width="1.8"/>
          ${dTxt(mx + 42, my - 4, "r Δr Δθ", { f: DC.acc, s: 15, a: "left" })}
          ${dTxt(pt(74, 24)[0] + 8, pt(74, 24)[1] - 6, "r", { f: DC.ink, s: 16 })}
          ${dTxt(cx - 16, cy + 24, "θ", { f: DC.teal, s: 17 })}
          ${dTxt(400, 84, "θ from θ₁ to θ₂", { s: 14, f: DC.ink, a: "left" })}
          ${dTxt(400, 108, "r from 0 to R(θ)", { s: 14, f: DC.ink, a: "left" })}`)
      };
    },
    "11.7": () => {
      const O = [250, 122], P = [358, 46], Q = [358, 158];
      return {
        caption: "Spherical coordinates: r is the distance from the origin, φ the angle down from the z-axis, θ the angle around it in the xy-plane.",
        svg: rawSVG(`
          <ellipse cx="272" cy="112" rx="152" ry="86" fill="${DC.blue}" fill-opacity="0.07" stroke="${DC.blue}" stroke-width="2.2"/>
          <line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="18" stroke="${DC.axis}" stroke-width="1.8" stroke-dasharray="5 4"/>
          <line x1="${O[0]}" y1="${O[1]}" x2="448" y2="146" stroke="${DC.axis}" stroke-width="1.8" stroke-dasharray="5 4"/>
          <line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${DC.acc}" stroke-width="2.6"/>
          <line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${DC.teal}" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="${O[0]}" y1="${O[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${DC.teal}" stroke-width="2"/>
          <path d="M ${O[0]} ${O[1] - 34} A 34 34 0 0 1 ${(O[0] + 34 * Math.sin(0.96)).toFixed(1)} ${(O[1] - 34 * Math.cos(0.96)).toFixed(1)}" fill="none" stroke="${DC.gold}" stroke-width="2.2"/>
          <path d="M ${(O[0] + 52).toFixed(1)} ${(O[1] + 14).toFixed(1)} A 54 54 0 0 1 ${(O[0] + 52).toFixed(1)} ${(O[1] + 38).toFixed(1)}" fill="none" stroke="${DC.blue}" stroke-width="2.2"/>
          <circle cx="${O[0]}" cy="${O[1]}" r="4.4" fill="${DC.ink}" stroke="#fffdf8" stroke-width="1.6"/>
          <circle cx="${P[0]}" cy="${P[1]}" r="5" fill="${DC.acc}" stroke="#fffdf8" stroke-width="1.6"/>
          <circle cx="${Q[0]}" cy="${Q[1]}" r="3.6" fill="${DC.teal}" stroke="#fffdf8" stroke-width="1.4"/>
          ${dTxt(258, 14, "z-axis", { s: 13 })}
          ${dTxt(452, 162, "x-axis", { s: 13, a: "left" })}
          ${dTxt(300, 66, "r", { f: DC.acc, s: 18 })}
          ${dTxt(O[0] + 44, O[1] - 34, "φ", { f: DC.gold, s: 17 })}
          ${dTxt(O[0] + 70, O[1] + 34, "θ", { f: DC.blue, s: 17 })}
          ${dTxt(P[0] + 12, P[1] - 10, "P", { f: DC.acc, s: 17, a: "left" })}`)
      };
    },

    /* ---------------- Chapter 12: vector calculus ---------------- */
    "12.1": () => ({
      caption: "A conservative field is a gradient: arrows point straight uphill from low to high potential, never swirling — the field of f = (x² + y²)/2.",
      svg: plotSVG(-2.6, 2.6, -1.7, 1.7, (C) => {
        let s = C.P(C.param((t) => [1.9 * Math.cos(t), 1.2 * Math.sin(t)], 0, 2 * Math.PI), DC.gold, 2, "6 4");
        for (let ix = -2; ix <= 2; ix += 1) {
          for (let iy = -1; iy <= 1; iy += 1) {
            const vx = ix * 0.95, vy = iy * 0.95;
            if (Math.hypot(vx, vy) < 0.4) continue;
            s += C.ARW(vx, vy, vx, vy, DC.teal, 1.9, 19);
          }
        }
        s += C.T(1.55, 1.45, "equipotential f = const", { f: DC.gold, s: 13 });
        s += C.T(-1.9, -1.4, "F = ∇f", { f: DC.teal, s: 15 });
        return s;
      }, [-2, -1, 0, 1, 2], [-1, 0, 1])
    }),
    "12.5": () => ({
      caption: "Green's theorem: circulation around the boundary ∂D (counterclockwise) equals the total curl summed over the region inside.",
      svg: plotSVG(-2.8, 2.8, -1.8, 1.8, (C) => {
        const bnd = C.param((t) => [2.35 * Math.cos(t), 1.3 * Math.sin(t)], 0, 2 * Math.PI);
        return [
          C.FILL(bnd + "Z", DC.gold, 0.16),
          C.P(bnd, DC.acc, 2.6),
          C.ARW(0, 1.3, -1, 0, DC.acc, 2.4, 24),
          C.ARW(0, -1.3, 1, 0, DC.acc, 2.4, 24),
          C.T(0, 0.12, "D", { f: DC.gold, s: 22 }),
          C.T(1.35, 1.5, "∂D", { f: DC.acc, s: 17 }),
          C.T(-0.4, -1.6, "∮ F·dr = ∬ (curl) dA", { s: 13 })
        ].join("");
      }, [-2, -1, 0, 1, 2], [-1, 0, 1])
    }),
    "12.10": () => ({
      caption: "Divergence theorem: what flows out of the closed surface equals the total divergence generated inside the volume.",
      svg: plotSVG(-2.9, 2.9, -1.85, 1.85, (C) => {
        const bnd = C.param((t) => [2.5 * Math.cos(t), 1.35 * Math.sin(t)], 0, 2 * Math.PI);
        return [
          C.FILL(bnd + "Z", DC.blue, 0.1),
          C.P(bnd, DC.blue, 2.6),
          C.ARW(0, 1.35, 0, 1, DC.acc, 2.4, 22),
          C.ARW(0, -1.35, 0, -1, DC.acc, 2.4, 22),
          C.ARW(2.5, 0, 1, 0, DC.acc, 2.4, 22),
          C.ARW(-2.5, 0, -1, 0, DC.acc, 2.4, 22),
          C.T(0, 0.12, "volume V", { f: DC.blue, s: 16 }),
          C.T(0.9, -1.65, "∯ F·n̂ dS = ∭ (∇·F) dV", { s: 13 })
        ].join("");
      }, [-2, -1, 0, 1, 2], [-1, 0, 1])
    }),

    /* ---------------- Chapter 13: differential equations ---------------- */
    "13.1": () => {
      const sol = (x) => x - 1 + Math.exp(-x);
      return {
        caption: "Slope field for y′ = x − y: tiny segments show the slope at each point, and solution curves flow along them. The dashed line y = x is the equilibrium.",
        svg: plotSVG(-3, 3, -2.3, 2.3, (C) => {
          let s = C.LN(-2.9, -2.9, 2.9, 2.9, DC.axis, 1.6, "6 4");
          for (let gx = -2.6; gx <= 2.6; gx += 0.65) {
            for (let gy = -2; gy <= 2; gy += 0.6) {
              s += C.SEG(gx, gy, gx - gy, DC.mute, 0.5);
            }
          }
          s += C.P(C.path(sol, -1.9, 2.9), DC.acc, 2.6);
          s += C.T(1.9, 2.05, "one solution", { f: DC.acc, s: 13 });
          s += C.T(-2.2, 1.5, "y = x", { s: 14 });
          return s;
        }, [-3, -2, -1, 0, 1, 2, 3], [-2, -1, 0, 1, 2])
      };
    },
    "13.5": () => {
      const P = (t) => 10 / (1 + 9 * Math.exp(-0.7 * t));
      return {
        caption: "Logistic growth: slow start, fastest near half the carrying capacity K, then levelling off at K as resources run out.",
        svg: plotSVG(-0.4, 10.4, 0, 11.4, (C) => [
          C.LN(0, 10, 10.2, 10, DC.teal, 2, "7 5"),
          C.P(C.path(P, 0, 10.2), DC.acc, 2.8),
          C.DOT(3.14, 5, 5, DC.blue),
          C.T(8.6, 10.55, "K = carrying capacity", { f: DC.teal, s: 13 }),
          C.T(3.14, 6.1, "fastest growth", { f: DC.blue, s: 13 }),
          C.T(0.4, 1.9, "P(t)", { f: DC.acc, s: 15 }),
          C.T(9.6, -0.9, "t", { s: 14 })
        ].join(""), [0, 2, 4, 6, 8, 10], [0, 5, 10])
      };
    },
    "13.6": () => ({
      caption: "Underdamped motion: oscillation inside a decaying envelope e^(−0.35t) — the spring settles at 0 without overshooting forever.",
      svg: plotSVG(-0.4, 10.4, -2.3, 2.3, (C) => [
        C.P(C.path((x) => Math.exp(-0.35 * x) * Math.cos(2 * x), 0, 10.2), DC.acc, 2.6),
        C.P(C.path((x) => Math.exp(-0.35 * x), 0, 10.2), DC.gold, 1.8, "6 4"),
        C.P(C.path((x) => -Math.exp(-0.35 * x), 0, 10.2), DC.gold, 1.8, "6 4"),
        C.T(0.5, 1.35, "y(t)", { f: DC.acc, s: 15 }),
        C.T(6.8, 0.65, "envelope ±e^(−0.35t)", { f: DC.gold, s: 13 }),
        C.T(9.4, -0.95, "t", { s: 14 })
      ].join(""), [0, 2, 4, 6, 8, 10], [-2, -1, 0, 1, 2])
    }),

    /* ---------------- Chapter 14: bonus ---------------- */
    "14.1": () => ({
      caption: "Fourier series: stacking sine waves (with weights 1, 1/3, 1/5…) builds a square wave. More terms sharpen the jumps — with Gibbs overshoot.",
      svg: plotSVG(-3.3, 3.3, -1.55, 1.65, (C) => {
        const sq = (x) => (Math.sin(x) >= 0 ? 1 : -1);
        let stepped = "";
        const pts = [];
        for (let xv = -3.2; xv <= 3.2; xv += 0.2) pts.push([xv, sq(xv + 0.001)]);
        pts.forEach(([xv, yv], i) => { stepped += `${i === 0 ? "M" : "L"}${C.X(xv).toFixed(1)} ${C.Y(yv).toFixed(1)} `; });
        const partial = (n) => (x) => {
          let sum = 0;
          for (let k = 1; k <= 2 * n + 1; k += 2) sum += Math.sin(k * x) / k;
          return (4 / Math.PI) * sum;
        };
        return [
          C.P(stepped, DC.ink, 2.2),
          C.P(C.path(partial(2), -3.2, 3.2), DC.teal, 2.4),
          C.P(C.path(partial(0), -3.2, 3.2), DC.gold, 1.8, "6 4"),
          C.T(-2.2, 1.35, "square wave", { f: DC.ink, s: 14 }),
          C.T(1.3, -1.3, "5 terms", { f: DC.teal, s: 13 }),
          C.T(2.3, 1.35, "1 term", { f: DC.gold, s: 13 })
        ].join("");
      }, [-3, -2, -1, 0, 1, 2, 3], [-1, 0, 1])
    }),
    "14.4": () => {
      const gam = (z) => {
        if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gam(1 - z));
        const c = [0.99999999998780993, 148.18511636843136, -125.18291489314925, 752.13451879041652, -151.77744249472442, 80.03460534778986, -22.11085243416947, 2.45350344457961, -0.55788164271369];
        let x = c[0];
        for (let i = 1; i < c.length; i += 1) x += c[i] / (z + i - 1);
        const t = z + c.length - 1.5;
        return Math.sqrt(2 * Math.PI) * Math.pow(t, z - 0.5) * Math.exp(-t) * x;
      };
      return {
        caption: "The Gamma function extends factorials: Γ(n + 1) = n!. It dips to 1 at x = 1 and 2, then takes off — with a pole at x = 0.",
        svg: plotSVG(0.02, 4.3, -0.3, 4.4, (C) => [
          C.LN(0.02, -0.25, 0.02, 4.3, DC.acc, 1.8, "6 4"),
          C.P(C.path(gam, 0.05, 4.2), DC.blue, 2.6),
          C.DOT(1, 1), C.DOT(2, 1), C.DOT(3, 2),
          C.T(1, 1.45, "Γ(1) = 1", { s: 13 }),
          C.T(2, 1.45, "Γ(2) = 1", { s: 13 }),
          C.T(3, 2.45, "Γ(3) = 2", { s: 13 }),
          C.T(0.35, 3.6, "Γ(x)", { f: DC.blue, s: 16 }),
          C.T(0.12, -0.28, "pole", { f: DC.acc, s: 12, a: "left" })
        ].join(""), [0, 1, 2, 3, 4], [0, 1, 2, 3, 4])
      };
    },
    "14.6": () => {
      const bell = (x) => Math.exp(-x * x);
      return {
        caption: "The Gaussian bell e^(−x²): its total area is √π, and the error function erf(x) measures the accumulated area up to x.",
        svg: plotSVG(-3.1, 3.1, 0, 1.25, (C) => [
          C.FILL(C.area(bell, -3, 3, 0), DC.gold, 0.28),
          C.P(C.path(bell, -3, 3), DC.acc, 2.8),
          C.LN(0, 0, 0, 1.15, DC.axis, 1.5, "5 4"),
          C.DOT(-0.707, bell(-0.707), 4, DC.teal), C.DOT(0.707, bell(0.707), 4, DC.teal), C.DOT(0, 1, 4, DC.acc),
          C.T(0, 1.18, "peak 1", { f: DC.acc, s: 13 }),
          C.T(-2.2, 0.45, "total area = √π", { f: DC.gold, s: 14 }),
          C.T(1.75, 0.62, "e^(−x²)", { f: DC.acc, s: 16 }),
          C.T(0.707, 0.18, "inflection ±1/√2", { f: DC.teal, s: 11 })
        ].join(""), [-3, -2, -1, 0, 1, 2, 3], [0, 0.5, 1])
      };
    }
  };

  /* ------------------------------------------------------------- chapters */

  const chapterEls = [];
  const fitTargets = [];

  const copyIcon =
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

  chapters.forEach((chapter, chapterIndex) => {
    const chapterNumber = chapterIndex + 1;
    const count = chapter.formulas.length;

    const section = document.createElement("section");
    section.className = "chapter";
    section.id = `ch-${chapterNumber}`;
    section.dataset.chapter = String(chapterNumber);
    section.setAttribute("aria-labelledby", `ch-${chapterNumber}-title`);

    section.innerHTML = `
      <header class="chapter-head">
        <div class="chapter-num" aria-hidden="true">${pad2(chapterNumber)}</div>
        <div class="chapter-heading">
          <p class="chapter-kicker">Chapter ${pad2(chapterNumber)} <span>&middot;</span> ${esc(partLabel(chapterNumber))}</p>
          <h2 id="ch-${chapterNumber}-title">${esc(chapter.title)}</h2>
          <p class="chapter-intro">${esc(chapter.intro)}</p>
        </div>
        <div class="chapter-meta">
          <span class="chapter-count">${count} formula${count === 1 ? "" : "s"}</span>
          <span class="chapter-match-note" aria-hidden="true"></span>
        </div>
      </header>
      <div class="formula-grid"></div>`;

    const grid = $(".formula-grid", section);
    const chapterCountEl = $(".chapter-count", section);
    const chapterMatchEl = $(".chapter-match-note", section);
    const cards = [];

    chapter.formulas.forEach((formula, formulaIndex) => {
      const number = `${chapterNumber}.${formulaIndex + 1}`;
      let diagram = null;
      try {
        diagram = DIAGRAMS[number] ? DIAGRAMS[number]() : null;
      } catch (error) {
        diagram = null;
      }
      const card = document.createElement("article");
      card.className = "formula-card";
      card.id = `f-${chapterNumber}-${formulaIndex + 1}`;
      card.dataset.formula = number;

      card.innerHTML = `
        <div class="formula-head">
          <span class="formula-num">${number}</span>
          <h3 class="formula-name">${esc(formula.name)}</h3>
          <button class="copy-btn" type="button" aria-label="Copy LaTeX for ${esc(formula.name)}" title="Copy LaTeX">
            ${copyIcon}
            <span>Copy TeX</span>
          </button>
        </div>
        <div class="math-frame">
          <div class="formula-display"></div>
          <span class="scroll-cue" aria-hidden="true">scroll &rarr;</span>
        </div>
        ${diagram ? `<figure class="formula-figure">${diagram.svg}<figcaption><span class="fig-label">Figure ${number}</span>${esc(diagram.caption)}</figcaption></figure>` : ""}
        <p class="formula-desc">${esc(formula.description)}</p>
        <div class="example">
          <div class="example-head">
            <span class="example-label">Worked example</span>
            <span class="example-id">Example ${number}</span>
          </div>
          <p class="example-problem"><span class="problem-tag">Problem</span>${esc(formula.example.problem)}</p>
          <div class="math-frame is-steps">
            <div class="example-steps"></div>
            <span class="scroll-cue" aria-hidden="true">scroll &rarr;</span>
          </div>
          <div class="example-answer">
            <span class="answer-label">Answer</span>
            <div class="answer-math"></div>
          </div>
        </div>`;

      const display = $(".formula-display", card);
      const steps = $(".example-steps", card);
      const answer = $(".answer-math", card);

      renderTex(display, formula.tex, true);
      if (formula.tex.length > 170) display.classList.add("is-dense");
      if (formula.tex.length > 330) display.classList.add("is-xdense");

      renderTex(steps, formula.example.display, true);
      if (formula.example.display.length > 180) steps.classList.add("is-dense");
      if (formula.example.display.length > 340) steps.classList.add("is-xdense");

      renderTex(answer, formula.example.answer, false);

      fitTargets.push({ el: display, card, kind: "formula", frame: display.parentElement });
      fitTargets.push({ el: steps, card, kind: "example", frame: steps.parentElement });
      fitTargets.push({ el: answer, card, kind: "answer" });

      const copyBtn = $(".copy-btn", card);
      copyBtn.addEventListener("click", () => copyTeX(copyBtn, formula.tex));

      card.dataset.search = fold(
        [
          `chapter ${chapterNumber}`,
          chapter.title,
          chapter.intro,
          number,
          formula.name,
          formula.tex,
          formula.description,
          formula.example.problem,
          formula.example.display,
          formula.example.answer,
          diagram ? diagram.caption : ""
        ].join(" \n ")
      );

      grid.appendChild(card);
      cards.push(card);
    });

    chaptersContainer.appendChild(section);

    chapterEls.push({
      index: chapterNumber,
      section,
      grid,
      cards,
      chapterCountEl,
      chapterMatchEl,
      total: count
    });
  });

  /* ------------------------------------------------------- formula fitting */

  // Long display formulas either span both grid columns (desktop) or scale
  // down to fit their card. Anything still too wide at the minimum readable
  // size keeps its horizontal scrollbar instead of pushing the page sideways.

  let fitTimer = 0;

  const MIN_KATEX_PX = { formula: 9.6, example: 8.8, answer: 9.4 };

  // Single batched read pass: no styles are written while measuring.
  function measureFitTargets() {
    return fitTargets.map((target) => {
      const { el, card, kind } = target;
      const kid = el.querySelector(".katex-display > .katex") || el.querySelector(".katex");
      if (!kid) return null;
      const style = getComputedStyle(el);
      const pad = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const kidWidth = kid.getBoundingClientRect().width;
      return {
        el, card, kind, kid,
        avail: el.clientWidth - pad - 1,
        rawAvail: el.clientWidth - pad,
        container: parseFloat(style.fontSize) || 16,
        kidSize: parseFloat(getComputedStyle(kid).fontSize) || 16,
        kidWidth
      };
    });
  }

  function fitAllMath() {
    // 1. Reset inline sizes and span classes in one write batch.
    fitTargets.forEach((target) => {
      target.el.style.fontSize = "";
      if (target.kind === "formula") target.card.classList.remove("is-wide");
    });

    // 2. Measure everything (one layout).
    let items = measureFitTargets();

    // 3. Promote very long formulas to full-row cards on two-column layouts.
    //    1.55x means a formula that would otherwise drop below ~65% size gets
    //    the full row instead; mildly long formulas just scale down slightly.
    if (window.innerWidth >= 1200) {
      let promoted = false;
      items.forEach((m) => {
        if (m && m.kind === "formula" && m.rawAvail > 0 && m.kidWidth > m.rawAvail * 1.55) {
          m.card.classList.add("is-wide");
          promoted = true;
        }
      });
      if (promoted) items = measureFitTargets(); // re-measure the widened cards (one layout)
    }

    // 4. Decide every new font size from the measurements, then write once.
    const changes = [];
    items.forEach((m) => {
      if (!m || m.avail < 60 || m.kidWidth <= m.avail + 0.5) return;
      const minK = MIN_KATEX_PX[m.kind] || 9.4;
      const ratio = m.avail / m.kidWidth;
      const next = m.kidSize * ratio <= minK
        ? m.container * (minK / m.kidSize)
        : m.container * ratio * 0.985;
      changes.push([m, Math.max(next, 5)]);
    });
    changes.forEach(([m, px]) => {
      m.el.style.fontSize = `${px.toFixed(2)}px`;
    });

    // 5. One verification read: nudge anything still a hair too wide.
    if (changes.length) {
      const verify = changes.map(([m]) => ({
        m,
        width: m.kid.getBoundingClientRect().width,
        kidSize: parseFloat(getComputedStyle(m.kid).fontSize) || 16,
        container: parseFloat(getComputedStyle(m.el).fontSize) || 16
      }));
      verify.forEach((v) => {
        if (v.width <= v.m.avail + 0.5) return;
        const minK = MIN_KATEX_PX[v.m.kind] || 9.4;
        const next = Math.max(v.container * (v.m.avail / v.width) * 0.995, v.container * (minK / v.kidSize));
        v.m.el.style.fontSize = `${Math.max(next, 5).toFixed(2)}px`;
      });
    }

    // 6. Flag the few boxes that still need a sideways swipe at the minimum
    //    readable size so the page shows a clear "scroll" cue instead of
    //    silently clipping the formula.
    syncScrollCues();
  }

  function syncScrollCues() {
    const overflow = [];
    fitTargets.forEach((target) => {
      if (!target.frame) return;
      overflow.push([target, target.el.scrollWidth > target.el.clientWidth + 1]);
    });
    overflow.forEach(([target, needsScroll]) => {
      target.frame.classList.toggle("is-scrollable", needsScroll);
    });
  }

  function queueFit() {
    window.clearTimeout(fitTimer);
    fitTimer = window.setTimeout(fitAllMath, 160);
  }

  /* ----------------------------------------------------------- copy LaTeX */

  async function copyTeX(button, text) {
    const label = $("span", button);
    if (!label) return;
    const originalLabel = "Copy TeX";
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-1000px";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      helper.remove();
    }

    button.classList.toggle("is-copied", copied);
    label.textContent = copied ? "Copied!" : "Copy failed";
    button.title = copied ? "Copied to clipboard" : "Select the formula and copy manually";
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(() => {
      button.classList.remove("is-copied");
      label.textContent = originalLabel;
      button.title = "Copy LaTeX";
    }, 1600);
  }

  /* --------------------------------------------------------------- search */

  const state = { query: "", activeChapter: null };

  function updateChromeOffset() {
    const headerHeight = siteHeader ? siteHeader.offsetHeight : 68;
    const toolbarHeight = atlasToolbar ? atlasToolbar.offsetHeight : 64;
    const offset = Math.round(headerHeight + toolbarHeight + 12);
    document.documentElement.style.setProperty("--sticky-offset", `${offset}px`);
  }

  function applyFilter(rawQuery) {
    const query = rawQuery.trim();
    const tokens = fold(query).split(/\s+/).filter(Boolean);
    const filtering = tokens.length > 0;
    state.query = query;

    let totalMatches = 0;
    let chapterMatches = 0;

    chapterEls.forEach((chapter) => {
      let count = 0;
      chapter.cards.forEach((card) => {
        const haystack = card.dataset.search || "";
        const match = !filtering || tokens.every((token) => haystack.includes(token));
        card.hidden = !match;
        if (match) count += 1;
      });

      totalMatches += count;
      const showChapter = !filtering || count > 0;
      chapter.section.hidden = !showChapter;
      if (showChapter) chapterMatches += 1;

      chapter.chapterCountEl.textContent = filtering
        ? `${count} of ${chapter.total} formula${chapter.total === 1 ? "" : "s"}`
        : `${chapter.total} formula${chapter.total === 1 ? "" : "s"}`;
      chapter.chapterMatchEl.textContent = filtering && count > 0 ? `${count} match${count === 1 ? "" : "es"}` : "";

      const tocItem = tocItems[chapter.index - 1];
      if (tocItem) tocItem.hidden = filtering && count === 0;
    });

    atlasToolbar.classList.toggle("is-filtering", filtering);

    if (filtering) {
      resultCount.textContent = `${totalMatches} formula${totalMatches === 1 ? "" : "s"} in ${chapterMatches} chapter${chapterMatches === 1 ? "" : "s"}`;
      clearSearch.hidden = false;
      emptyState.hidden = totalMatches !== 0;
      atlasEnd.hidden = totalMatches === 0;
    } else {
      resultCount.textContent = `${totalFormulas} formulas \u00b7 ${chapters.length} chapters`;
      clearSearch.hidden = true;
      emptyState.hidden = true;
      atlasEnd.hidden = false;
    }

    updateChromeOffset();
    updateScrollUI();
  }

  let filterFrame = 0;

  function queueFilter() {
    if (filterFrame) cancelAnimationFrame(filterFrame);
    filterFrame = requestAnimationFrame(() => {
      filterFrame = 0;
      applyFilter(searchInput.value);
    });
  }

  function clearAndFocusSearch() {
    searchInput.value = "";
    applyFilter("");
    searchInput.focus({ preventScroll: true });
  }

  searchInput.addEventListener("input", queueFilter);

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const firstVisible = chapterEls.find((chapter) => !chapter.section.hidden);
      if (firstVisible) {
        event.preventDefault();
        firstVisible.section.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "start"
        });
      }
    } else if (event.key === "Escape") {
      if (searchInput.value) {
        event.preventDefault();
        clearAndFocusSearch();
      } else {
        searchInput.blur();
      }
    }
  });

  clearSearch.addEventListener("click", clearAndFocusSearch);
  emptyClear.addEventListener("click", clearAndFocusSearch);

  $$(".search-hints button").forEach((button) => {
    button.addEventListener("click", () => {
      const query = button.dataset.query || button.textContent.trim();
      searchInput.value = query;
      applyFilter(query);
      searchInput.focus({ preventScroll: true });
      searchInput.setSelectionRange(query.length, query.length);
    });
  });

  /* ------------------------------------------------------------ mobile TOC */

  const isTocOpen = () => toc.classList.contains("open");

  function openToc() {
    if (!mobileToc.matches) return;
    toc.classList.add("open");
    tocBackdrop.classList.add("open");
    document.body.classList.add("toc-open");
    tocToggle.setAttribute("aria-expanded", "true");
    toc.setAttribute("aria-hidden", "false");

    const activeLink = $(".toc-link.is-active", toc);
    if (activeLink) {
      requestAnimationFrame(() => {
        toc.scrollTop = Math.max(0, activeLink.offsetTop - 150);
      });
    }
    tocClose.focus({ preventScroll: true });
  }

  function closeToc(returnFocus) {
    if (!isTocOpen()) return;
    toc.classList.remove("open");
    tocBackdrop.classList.remove("open");
    document.body.classList.remove("toc-open");
    tocToggle.setAttribute("aria-expanded", "false");
    if (mobileToc.matches) toc.setAttribute("aria-hidden", "true");
    if (returnFocus) tocToggle.focus({ preventScroll: true });
  }

  function syncTocForViewport() {
    if (mobileToc.matches) {
      if (!isTocOpen()) {
        toc.setAttribute("aria-hidden", "true");
        tocToggle.setAttribute("aria-expanded", "false");
      }
    } else {
      closeToc(false);
      toc.removeAttribute("aria-hidden");
      tocBackdrop.classList.remove("open");
      document.body.classList.remove("toc-open");
    }
  }

  tocToggle.addEventListener("click", () => {
    if (isTocOpen()) closeToc(true);
    else openToc();
  });

  tocClose.addEventListener("click", () => closeToc(true));
  tocBackdrop.addEventListener("click", () => closeToc(true));

  tocList.addEventListener("click", (event) => {
    const link = event.target.closest("a.toc-link");
    if (!link) return;
    const target = document.getElementById(link.dataset.target);
    if (!target) return;

    event.preventDefault();
    const wasMobile = mobileToc.matches;
    if (wasMobile) closeToc(false);

    history.replaceState(null, "", `#${link.dataset.target}`);

    const scrollToTarget = () => {
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });
    };

    if (wasMobile) {
      requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
    } else {
      scrollToTarget();
    }
  });

  if (typeof mobileToc.addEventListener === "function") {
    mobileToc.addEventListener("change", syncTocForViewport);
  } else if (typeof mobileToc.addListener === "function") {
    mobileToc.addListener(syncTocForViewport);
  }
  syncTocForViewport();

  /* -------------------------------------------------------- scroll effects */

  function getVisibleChapters() {
    return chapterEls.filter((chapter) => !chapter.section.hidden);
  }

  function updateActiveToc() {
    const visible = getVisibleChapters();
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const stickyOffset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sticky-offset")) || 140;
    const threshold = stickyOffset + 8;
    const doc = document.documentElement;

    let current = null;
    for (let i = 0; i < visible.length; i += 1) {
      const chapter = visible[i];
      if (chapter.section.getBoundingClientRect().top <= threshold) current = chapter;
      else break;
    }

    if (visible.length && scrollY + window.innerHeight >= doc.scrollHeight - 6) {
      current = visible[visible.length - 1];
    }

    state.activeChapter = current ? current.index : null;

    tocLinks.forEach((link) => {
      const item = link.closest(".toc-item");
      const isActive = state.activeChapter !== null && item && Number(item.dataset.chapter) === state.activeChapter;
      link.classList.toggle("is-active", Boolean(isActive));
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  let scrollTicking = false;

  function updateScrollUI() {
    const doc = document.documentElement;
    const scrollY = window.scrollY || doc.scrollTop || 0;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (toTop) toTop.classList.toggle("show", scrollY > 720);

    updateActiveToc();
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      updateScrollUI();
    });
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    updateChromeOffset();
    requestScrollUpdate();
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      fitAllMath();
      updateChromeOffset();
      requestScrollUpdate();
    }, 140);
  });

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });

  // Refit formulas once web fonts settle, after full load, and when the toolbar resizes.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      queueFit();
      updateChromeOffset();
      updateScrollUI();
    });
  }
  window.addEventListener("load", () => {
    queueFit();
    updateChromeOffset();
    updateScrollUI();
  });
  window.setTimeout(() => {
    queueFit();
    updateChromeOffset();
    updateScrollUI();
  }, 650);
  if (typeof ResizeObserver === "function" && atlasToolbar) {
    const observer = new ResizeObserver(() => updateChromeOffset());
    observer.observe(atlasToolbar);
  }

  /* --------------------------------------------------------- keyboard help */

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target instanceof HTMLElement &&
      (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

    if (event.key === "/" && !isTyping && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }

    if (event.key === "Escape" && isTocOpen()) {
      event.preventDefault();
      closeToc(true);
      return;
    }

    if (event.key === "Tab" && isTocOpen() && mobileToc.matches) {
      const focusables = $$("a[href], button:not([disabled])", toc).filter(
        (el) => el.offsetParent !== null && !el.closest("[hidden]")
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------------------------------------------------------------- printing */

  $$("#printBtnTop, #printBtnEnd, #printBtnTips").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  let printRestore = null;

  window.addEventListener("beforeprint", () => {
    if (searchInput.value) {
      printRestore = searchInput.value;
      searchInput.value = "";
      applyFilter("");
    }
    if (isTocOpen()) closeToc(false);
  });

  window.addEventListener("afterprint", () => {
    if (printRestore !== null) {
      searchInput.value = printRestore;
      applyFilter(printRestore);
      printRestore = null;
    }
  });

  /* ------------------------------------------------------------------ init */

  applyFilter("");
  fitAllMath();
  updateChromeOffset();
  updateScrollUI();
})();
