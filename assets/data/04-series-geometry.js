/* Calculus Atlas — Part 4: Sequences & Series, Parametric, Polar & Vector Functions */
(() => {
  const r = String.raw;
  const chapters = (window.CALC_CHAPTERS = window.CALC_CHAPTERS || []);

  chapters.push({
    id: "sequences-series",
    title: "Sequences & Infinite Series",
    intro: "A series is an infinite sum, and convergence asks whether that sum settles on a finite number. These tests decide convergence, estimate remainders, and turn familiar functions into power series you can differentiate and integrate term by term.",
    formulas: [
      {
        name: "Limits of sequences and monotone convergence",
        tex: r`\lim_{n\to\infty}a_n=L,\qquad \left|a_n-b_n\right|\le c_n,\quad c_n\to0\ \Rightarrow\ a_n\to b_n;\qquad \text{bounded + monotone}\ \Rightarrow\ \text{converges}`,
        description: "A sequence converges when its terms approach a single finite limit. To evaluate rational-type limits, divide by the highest power of n. Bounded and eventually increasing (or decreasing) sequences always converge; the value may not be obvious, but it exists.",
        example: {
          problem: "Find lim(n→∞) (2n² + 3)/(5n² − n).",
          display: r`\lim_{n\to\infty}\frac{2n^2+3}{5n^2-n}=\lim_{n\to\infty}\frac{2+\frac{3}{n^2}}{5-\frac1n}=\frac25`,
          answer: r`\frac25`
        }
      },
      {
        name: "Geometric series",
        tex: r`\sum_{n=1}^{\infty}ar^{n-1}=\frac{a}{1-r}\quad(|r|<1),\qquad S_N=a\frac{1-r^N}{1-r},\qquad \text{diverges if }|r|\ge1`,
        description: "Each term is r times the previous one. When |r| < 1 the partial sums approach a/(1 − r); otherwise the terms fail to go to zero (or oscillate) and the series diverges. Recognising a geometric series is often the quickest convergence test.",
        example: {
          problem: "Evaluate 3 + 1 + 1/3 + 1/9 + ⋯.",
          display: r`a=3,\quad r=\frac13;\qquad S=\frac{3}{1-\frac13}=\frac{3}{\frac23}`,
          answer: r`S=\frac92`
        }
      },
      {
        name: "p-series and the harmonic series",
        tex: r`\sum_{n=1}^{\infty}\frac1{n^p}\ \begin{cases}\text{converges}, & p>1\\[2pt] \text{diverges}, & p\le1\end{cases}\qquad \text{harmonic: }\sum_{n=1}^{\infty}\frac1n\ \text{diverges}`,
        description: "The p-series is the reference scale for series with power-type terms. p = 1 is the harmonic series, which diverges very slowly even though its terms tend to zero — the standard counterexample to the converse of the divergence test.",
        example: {
          problem: "Does ∑ 1/(n√n) converge?",
          display: r`\sum_{n=1}^{\infty}\frac{1}{n\sqrt n}=\sum_{n=1}^{\infty}\frac{1}{n^{3/2}},\qquad p=\frac32>1`,
          answer: r`\text{Converges (p-series with }p=\tfrac32\text{).}`
        }
      },
      {
        name: "Divergence test (nth-term test)",
        tex: r`\lim_{n\to\infty}a_n\neq0\ \text{or does not exist}\ \Longrightarrow\ \sum_{n=1}^{\infty}a_n\ \text{diverges};\qquad \lim_{n\to\infty}a_n=0\ \not\Rightarrow\ \text{convergence}`,
        description: "If the individual terms do not shrink to zero, adding infinitely many of them cannot settle on a finite total. The test can only prove divergence: a limit of zero is necessary for convergence but never sufficient (compare the harmonic series).",
        example: {
          problem: "Does ∑ n/(2n + 1) converge?",
          display: r`\lim_{n\to\infty}\frac{n}{2n+1}=\frac12\neq0`,
          answer: r`\text{Diverges by the divergence test.}`
        }
      },
      {
        name: "Integral test and comparison tests",
        tex: r`\begin{gathered}\text{Integral test: }f\text{ positive, continuous, decreasing};\quad \sum_{n=1}^{\infty}f(n)\ \text{and}\ \int_1^{\infty}f(x)\,dx\ \text{both converge or both diverge}\\[4pt] \text{Direct: }0\le a_n\le b_n;\quad \sum b_n\text{ conv.}\Rightarrow\sum a_n\text{ conv.};\qquad \text{Limit: }\lim_{n\to\infty}\frac{a_n}{b_n}=c\in(0,\infty)\end{gathered}`,
        description: "The integral test converts a series into an improper integral when the terms come from a nice decreasing function. Comparison tests are for positive-term series: bound above by a known convergent series, or below by a known divergent one. The limit comparison test is usually easiest when terms are ratios of polynomials, exponentials or factorials.",
        example: {
          problem: "Does ∑ 1/(n² + 1) converge?",
          display: r`0<\frac{1}{n^2+1}<\frac{1}{n^2}\quad(n\ge1);\qquad \sum_{n=1}^{\infty}\frac1{n^2}\ \text{converges (}p=2>1\text{)}`,
          answer: r`\text{Converges by direct comparison.}`
        }
      },
      {
        name: "Ratio and root tests",
        tex: r`L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\quad\text{or}\quad L=\lim_{n\to\infty}\sqrt[n]{|a_n|};\qquad L<1\Rightarrow\sum a_n\ \text{converges absolutely},\quad L>1\Rightarrow\sum a_n\ \text{diverges}`,
        description: "Both tests compare the growth of |aₙ| to a geometric series. If L = 1 the test is inconclusive and another method is needed. The ratio test excels with factorials and exponentials; the root test handles nth powers and expressions like (ln n)ⁿ.",
        example: {
          problem: "Does ∑ 2ⁿ/n! converge?",
          display: r`\left|\frac{a_{n+1}}{a_n}\right|=\frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}=\frac{2}{n+1}\ \longrightarrow\ 0<1`,
          answer: r`\text{Converges absolutely.}`
        }
      },
      {
        name: "Alternating series test and absolute convergence",
        tex: r`\sum(-1)^{n+1}b_n,\ b_n>0:\quad b_{n+1}\le b_n,\ \lim_{n\to\infty}b_n=0\ \Rightarrow\ \text{converges};\qquad |S-S_N|\le b_{N+1}`,
        description: "An alternating series with terms decreasing in size to zero converges. Its truncation error is no larger than the first omitted term. A series converges absolutely when ∑|aₙ| converges; absolute convergence implies convergence, but conditional convergence (like ∑(−1)ⁿ⁺¹/n) does not.",
        example: {
          problem: "Does ∑ (−1)ⁿ⁺¹/n converge? Bound the error after four terms.",
          display: r`b_n=\frac1n\downarrow0;\qquad S_4=1-\frac12+\frac13-\frac14;\qquad |S-S_4|\le b_5`,
          answer: r`\text{Converges (conditionally);}\quad |S-S_4|\le\frac15.`
        }
      },
      {
        name: "Power series and radius of convergence",
        tex: r`\sum_{n=0}^{\infty}c_n(x-a)^n,\qquad R=\frac{1}{\limsup_{n\to\infty}\sqrt[n]{|c_n|}}\ \text{or}\ R=\lim_{n\to\infty}\left|\frac{c_n}{c_{n+1}}\right|`,
        description: "A power series converges absolutely for |x − a| < R and diverges for |x − a| > R. The endpoints x = a ± R must be tested separately, using the convergence tests from this chapter. Inside the interval, the series can be differentiated and integrated term by term.",
        example: {
          problem: "Find the interval of convergence of ∑ (x − 2)ⁿ/(n·3ⁿ).",
          display: r`R=\lim_{n\to\infty}\left|\frac{c_n}{c_{n+1}}\right|=3;\qquad x=5:\ \sum\frac1n\ \text{diverges};\quad x=-1:\ \sum\frac{(-1)^n}{n}\ \text{converges}`,
          answer: r`\text{Interval of convergence: }[-1,5)`
        }
      },
      {
        name: "Taylor and Maclaurin series",
        tex: r`f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n,\qquad T_N(x)=\sum_{n=0}^{N}\frac{f^{(n)}(a)}{n!}(x-a)^n,\qquad R_N(x)=\frac{f^{(N+1)}(c)}{(N+1)!}(x-a)^{N+1}`,
        description: "A smooth function can be rebuilt from its value and derivatives at a single point a. Setting a = 0 gives the Maclaurin series. The Lagrange remainder R_N estimates the error of the degree-N Taylor polynomial: on an interval, bound the next derivative to bound the error.",
        example: {
          problem: "Find the second-degree Taylor polynomial of f(x) = √x at a = 4.",
          display: r`f(4)=2,\quad f'(x)=\frac{1}{2\sqrt x}\Rightarrow f'(4)=\frac14,\quad f''(x)=-\frac{1}{4x^{3/2}}\Rightarrow f''(4)=-\frac{1}{32}`,
          answer: r`T_2(x)=2+\frac{x-4}{4}-\frac{(x-4)^2}{64}`
        }
      },
      {
        name: "Common Maclaurin series",
        tex: r`\begin{aligned}\frac{1}{1-x}&=\sum_{n=0}^{\infty}x^n\ (|x|<1) & e^x&=\sum_{n=0}^{\infty}\frac{x^n}{n!}\\ \sin x&=\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n+1)!} & \cos x&=\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n}}{(2n)!}\\ \ln(1+x)&=\sum_{n=1}^{\infty}\frac{(-1)^{n+1}x^n}{n}\ (-1<x\le1) & \tan^{-1}x&=\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{2n+1}\ (|x|\le1)\end{aligned}`,
        description: "These building blocks are worth memorising. Substitute into them, multiply, differentiate or integrate term by term to get series for related functions — usually much faster than computing derivatives one by one.",
        example: {
          problem: "Use series to evaluate lim(x→0) (sin x − x)/x³.",
          display: r`\sin x-x=\left(x-\frac{x^3}{6}+\frac{x^5}{120}-\cdots\right)-x=-\frac{x^3}{6}+\frac{x^5}{120}-\cdots`,
          answer: r`\lim_{x\to0}\frac{\sin x-x}{x^3}=-\frac16`
        }
      },
      {
        name: "Binomial series",
        tex: r`(1+x)^k=1+kx+\frac{k(k-1)}{2!}x^2+\frac{k(k-1)(k-2)}{3!}x^3+\cdots=\sum_{n=0}^{\infty}\binom{k}{n}x^n\quad(|x|<1)`,
        description: "Newton's binomial series extends the binomial theorem to any real exponent k. For a non-negative integer k the series terminates as a polynomial; otherwise it is infinite and converges only for |x| < 1 (endpoints depend on k).",
        example: {
          problem: "Expand √(1 + x) through the x² term and estimate √1.1.",
          display: r`k=\frac12:\quad (1+x)^{1/2}=1+\frac12x+\frac{\frac12(-\frac12)}{2}x^2+\cdots=1+\frac x2-\frac{x^2}{8}+\cdots`,
          answer: r`\sqrt{1.1}\approx 1+0.05-0.00125=1.04875`
        }
      },
      {
        name: "Term-by-term calculus and series for π",
        tex: r`\left(\sum a_nx^n\right)'=\sum n a_nx^{n-1},\qquad \int_0^x\left(\sum a_n t^n\right)dt=\sum\frac{a_n}{n+1}x^{n+1}\quad(|x|<R);\qquad \frac{\pi}{4}=1-\frac13+\frac15-\frac17+\cdots`,
        description: "Within the radius of convergence, power series behave like polynomials: differentiate and integrate term by term. Integrating the geometric series for 1/(1 + t²) produces the arctangent series and the famous Gregory–Leibniz formula for π.",
        example: {
          problem: "Use the arctangent series to approximate π with four terms of the Gregory–Leibniz series.",
          display: r`\frac{\pi}{4}\approx 1-\frac13+\frac15-\frac17=\frac{76}{105};\qquad \pi\approx 4\cdot\frac{76}{105}`,
          answer: r`\pi\approx 2.8952\quad(\text{true value }3.1416;\ \text{slow convergence})`
        }
      }
    ]
  });

  chapters.push({
    id: "parametric-polar-vectors",
    title: "Parametric, Polar & Vector-Valued Functions",
    intro: "Not every curve is a function y = f(x). Parametric equations track x and y separately, polar coordinates measure by angle and radius, and vector-valued functions package the coordinates into one object you can differentiate and integrate.",
    formulas: [
      {
        name: "Derivatives of parametric curves",
        tex: r`\frac{dy}{dx}=\frac{dy/dt}{dx/dt},\qquad \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt},\qquad x'(t)\neq0`,
        description: "The first derivative is the ratio of the coordinate rates. For the second derivative, differentiate dy/dx with respect to t first, then divide by dx/dt once more — do not simply differentiate y′/x′ with respect to x.",
        example: {
          problem: "For x = t², y = t³ − t, find dy/dx and d²y/dx² at t = 1.",
          display: r`\frac{dy}{dx}=\frac{3t^2-1}{2t}=\frac32t-\frac{1}{2t};\qquad \frac{d}{dt}\left(\frac{dy}{dx}\right)=\frac32+\frac{1}{2t^2};\qquad \frac{d^2y}{dx^2}=\frac{\frac32+\frac{1}{2t^2}}{2t}`,
          answer: r`\left.\frac{dy}{dx}\right|_{t=1}=1,\qquad \left.\frac{d^2y}{dx^2}\right|_{t=1}=1`
        }
      },
      {
        name: "Arc length and surface area for parametric curves",
        tex: r`L=\int_\alpha^\beta\sqrt{\left[x'(t)\right]^2+\left[y'(t)\right]^2}\,dt,\qquad S=2\pi\int_\alpha^\beta y(t)\sqrt{\left[x'(t)\right]^2+\left[y'(t)\right]^2}\,dt\quad(\text{about }x\text{-axis})`,
        description: "A tiny step in t produces a displacement vector ⟨x′(t), y′(t)⟩ dt whose length is ds. Integrate ds for arc length, or 2πy ds when the curve is rotated about the x-axis. Rotating about the y-axis replaces y(t) by x(t) as the radius.",
        example: {
          problem: "Find the length of the circle x = cos t, y = sin t for 0 ≤ t ≤ 2π.",
          display: r`x'=-\sin t,\quad y'=\cos t;\qquad L=\int_0^{2\pi}\sqrt{\sin^2t+\cos^2t}\,dt=\int_0^{2\pi}dt`,
          answer: r`L=2\pi`
        }
      },
      {
        name: "Polar coordinates and conversion",
        tex: r`x=r\cos\theta,\qquad y=r\sin\theta,\qquad r^2=x^2+y^2,\qquad \tan\theta=\frac yx,\qquad dA=r\,dr\,d\theta`,
        description: "Polar coordinates locate a point by distance r from the origin and angle θ from the positive x-axis. Choose θ by the quadrant of (x, y). The area element r dr dθ — with the extra factor r — is the key to polar integration.",
        example: {
          problem: "Convert the Cartesian point (−1, √3) to polar coordinates with r > 0 and 0 ≤ θ < 2π.",
          display: r`r=\sqrt{(-1)^2+(\sqrt3)^2}=2;\qquad \tan\theta=-\sqrt3,\quad \text{quadrant II}\ \Rightarrow\ \theta=\frac{2\pi}{3}`,
          answer: r`(r,\theta)=\left(2,\frac{2\pi}{3}\right)`
        }
      },
      {
        name: "Area and arc length in polar coordinates",
        tex: r`A=\frac12\int_\alpha^\beta\left[r(\theta)\right]^2d\theta,\qquad L=\int_\alpha^\beta\sqrt{\left[r(\theta)\right]^2+\left[r'(\theta)\right]^2}\,d\theta`,
        description: "A thin polar sector has area ½r² dθ, so integrating from α to β gives the area swept out by the radius. For arc length, the polar version of ds is √(r² + (r′)²) dθ. Sketch the curve and check the range of θ that traces the region exactly once.",
        example: {
          problem: "Find the area enclosed by the cardioid r = 1 + cos θ.",
          display: r`\begin{aligned}A&=\frac12\int_0^{2\pi}(1+\cos\theta)^2d\theta=\frac12\int_0^{2\pi}\left(1+2\cos\theta+\cos^2\theta\right)d\theta\\&=\frac12\left(2\pi+0+\pi\right)\end{aligned}`,
          answer: r`A=\frac{3\pi}{2}`
        }
      },
      {
        name: "Conic sections: standard forms and eccentricity",
        tex: r`\begin{gathered}\text{Parabola: }y^2=4px\quad(\text{focus }(p,0));\qquad \text{Ellipse: }\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\ c^2=a^2-b^2\\[4pt] \text{Hyperbola: }\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\ c^2=a^2+b^2,\ \text{asymptotes }y=\pm\frac ba x\\[4pt] \text{Polar form: }r=\frac{ed}{1\pm e\cos\theta}\ \text{or}\ r=\frac{ed}{1\pm e\sin\theta},\qquad e=\frac ca\end{gathered}`,
        description: "All conics are level sets of distance-to-focus versus distance-to-directrix: e < 1 ellipse, e = 1 parabola, e > 1 hyperbola. For ellipses the foci are (±c, 0) with c² = a² − b²; for hyperbolas c² = a² + b². Parametrically, ellipses use (a cos t, b sin t) and hyperbolas (a cosh t, b sinh t).",
        example: {
          problem: "Identify 9x² + 16y² = 144 and find its vertices, foci and eccentricity.",
          display: r`\frac{x^2}{16}+\frac{y^2}{9}=1:\quad a=4,\ b=3,\ c=\sqrt{16-9}=\sqrt7;\qquad e=\frac{\sqrt7}{4}`,
          answer: r`\text{Ellipse; vertices }(\pm4,0),\ \text{foci }(\pm\sqrt7,0),\ e=\frac{\sqrt7}{4}.`
        }
      },
      {
        name: "Derivatives and integrals of vector-valued functions",
        tex: r`\mathbf r(t)=\left\langle f(t),g(t),h(t)\right\rangle;\qquad \mathbf r'(t)=\left\langle f'(t),g'(t),h'(t)\right\rangle;\qquad \int_a^b\mathbf r(t)\,dt=\left\langle\int_a^b f(t)\,dt,\int_a^b g(t)\,dt,\int_a^b h(t)\,dt\right\rangle`,
        description: "Differentiate and integrate vector-valued functions component by component. The product rules carry over: (u·v)′ = u′·v + u·v′ and (u×v)′ = u′×v + u×v′. An indefinite integral adds a constant vector C.",
        example: {
          problem: "For r(t) = ⟨t², sin t, e^(2t)⟩, find r′(t) and ∫r(t) dt.",
          display: r`\mathbf r'(t)=\left\langle 2t,\ \cos t,\ 2e^{2t}\right\rangle;\qquad \int\mathbf r(t)\,dt=\left\langle\frac{t^3}{3},\ -\cos t,\ \frac{e^{2t}}{2}\right\rangle+\mathbf C`,
          answer: r`\mathbf r'(t)=\left\langle 2t,\cos t,2e^{2t}\right\rangle`
        }
      },
      {
        name: "Velocity, speed and acceleration",
        tex: r`\mathbf v(t)=\mathbf r'(t),\qquad \mathbf a(t)=\mathbf v'(t)=\mathbf r''(t),\qquad \text{speed}=\left|\mathbf v(t)\right|=\sqrt{\left[x'(t)\right]^2+\left[y'(t)\right]^2+\left[z'(t)\right]^2}`,
        description: "For a moving particle, the derivative of position is velocity and the derivative of velocity is acceleration. Speed is the magnitude of velocity, not velocity itself. Distance travelled over [a, b] is ∫|v(t)| dt.",
        example: {
          problem: "A particle has position r(t) = ⟨t², t³⟩. Find its velocity, acceleration and speed at t = 1.",
          display: r`\mathbf v(t)=\left\langle 2t,3t^2\right\rangle,\quad \mathbf a(t)=\left\langle 2,6t\right\rangle;\qquad \mathbf v(1)=\langle2,3\rangle,\quad |\mathbf v(1)|=\sqrt{4+9}`,
          answer: r`\mathbf v(1)=\langle2,3\rangle,\quad \mathbf a(1)=\langle2,6\rangle,\quad \text{speed}=\sqrt{13}`
        }
      },
      {
        name: "Tangential and normal components of acceleration",
        tex: r`a_T=\frac{\mathbf v\cdot\mathbf a}{|\mathbf v|}=\frac{d}{dt}|\mathbf v|,\qquad a_N=\frac{|\mathbf v\times\mathbf a|}{|\mathbf v|}=\sqrt{|\mathbf a|^2-a_T^2},\qquad \mathbf a=a_T\mathbf T+a_N\mathbf N`,
        description: "Acceleration splits into a tangential part a_T that changes speed and a normal part a_N that changes direction. For motion in a plane, |v × a| = |v_x a_y − v_y a_x|. This decomposition explains why a car moving at constant speed around a curve still accelerates.",
        example: {
          problem: "For r(t) = ⟨t², t³⟩, find a_T and a_N at t = 1.",
          display: r`\mathbf v(1)=\langle2,3\rangle,\quad \mathbf a(1)=\langle2,6\rangle,\quad |\mathbf v|=\sqrt{13},\quad |\mathbf v\times\mathbf a|=|2\cdot6-3\cdot2|=6;\qquad a_T=\frac{2(2)+3(6)}{\sqrt{13}}`,
          answer: r`a_T=\frac{8}{\sqrt{13}},\qquad a_N=\frac{6}{\sqrt{13}}`
        }
      },
      {
        name: "Curvature and radius of curvature",
        tex: r`\kappa=\left|\frac{d\mathbf T}{ds}\right|=\frac{\left|\mathbf r'(t)\times\mathbf r''(t)\right|}{\left|\mathbf r'(t)\right|^3},\qquad \kappa=\frac{|y''|}{\left[1+(y')^2\right]^{3/2}}\ \text{for }y=f(x),\qquad R=\frac1\kappa`,
        description: "Curvature measures how sharply a curve bends per unit length; a straight line has κ = 0 and a circle of radius R has κ = 1/R. The radius of curvature R is the radius of the circle that best matches the curve at that point.",
        example: {
          problem: "Find the curvature of y = x² at x = 1 and the radius of curvature there.",
          display: r`y'=2x=2,\quad y''=2;\qquad \kappa=\frac{2}{\left(1+2^2\right)^{3/2}}=\frac{2}{5\sqrt5}`,
          answer: r`\kappa=\frac{2}{5\sqrt5},\qquad R=\frac{5\sqrt5}{2}`
        }
      },
      {
        name: "Unit tangent, principal normal and binormal (TNB frame)",
        tex: r`\mathbf T(t)=\frac{\mathbf r'(t)}{|\mathbf r'(t)|},\qquad \mathbf N(t)=\frac{\mathbf T'(t)}{|\mathbf T'(t)|},\qquad \mathbf B(t)=\mathbf T(t)\times\mathbf N(t),\qquad \tau=-\frac{\mathbf B'(t)\cdot\mathbf N(t)}{|\mathbf r'(t)|}`,
        description: "T, N and B form a right-handed moving frame along a space curve: T points forward, N points toward the centre of curvature, and B = T × N points out of the osculating plane. Torsion τ measures how quickly the curve twists out of that plane.",
        example: {
          problem: "For the helix r(t) = ⟨cos t, sin t, t⟩, find T, N and B.",
          display: r`\mathbf r'=\langle-\sin t,\cos t,1\rangle,\ |\mathbf r'|=\sqrt2;\qquad \mathbf T=\frac{\langle-\sin t,\cos t,1\rangle}{\sqrt2};\qquad \mathbf N=\langle-\cos t,-\sin t,0\rangle`,
          answer: r`\mathbf B=\frac{\langle\sin t,-\cos t,1\rangle}{\sqrt2}`
        }
      }
    ]
  });
})();
