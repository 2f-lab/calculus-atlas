/* Calculus Atlas — Part 3: Integration Techniques, Definite Integrals & Applications */
(() => {
  const r = String.raw;
  const chapters = (window.CALC_CHAPTERS = window.CALC_CHAPTERS || []);

  chapters.push({
    id: "integration-techniques",
    title: "Integration: Techniques & Improper Integrals",
    intro: "Integration reverses differentiation, but recognising which technique to use is the real skill. Master the basic table, substitution, parts, trigonometric methods, partial fractions and numerical rules — then practise choosing among them.",
    formulas: [
      {
        name: "Basic indefinite integrals",
        tex: r`\begin{gathered}\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\neq-1),\qquad \int\frac1x\,dx=\ln|x|+C,\qquad \int e^x\,dx=e^x+C\\[4pt] \int a^x\,dx=\frac{a^x}{\ln a}+C,\qquad \int\sin x\,dx=-\cos x+C,\qquad \int\cos x\,dx=\sin x+C\\[4pt] \int\sec^2 x\,dx=\tan x+C,\qquad \int\csc^2 x\,dx=-\cot x+C,\qquad \int\sec x\tan x\,dx=\sec x+C\end{gathered}`,
        description: "Every entry is the reverse of a derivative from Chapter 4, and each indefinite integral carries an arbitrary constant C. The power rule fails only at n = −1, where the integral becomes a natural logarithm.",
        example: {
          problem: "Evaluate ∫ (4x³ − 2/x + 3eˣ) dx.",
          display: r`\int 4x^3\,dx-\int\frac2x\,dx+\int 3e^x\,dx=4\cdot\frac{x^4}{4}-2\ln|x|+3e^x+C`,
          answer: r`x^4-2\ln|x|+3e^x+C`
        }
      },
      {
        name: "Integration by substitution (u-substitution)",
        tex: r`\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\qquad u=g(x),\quad du=g'(x)\,dx`,
        description: "The chain rule in reverse. Look for an inner function g(x) whose derivative also appears in the integrand (up to a constant). For a definite integral, either change the limits to u-values or substitute back before evaluating.",
        example: {
          problem: "Evaluate ∫ 2x(x² + 1)⁵ dx.",
          display: r`u=x^2+1,\quad du=2x\,dx;\qquad \int u^5\,du=\frac{u^6}{6}+C`,
          answer: r`\frac{(x^2+1)^6}{6}+C`
        }
      },
      {
        name: "Integration by parts",
        tex: r`\int u\,dv=uv-\int v\,du,\qquad \int_a^b u\,dv=\Big[uv\Big]_a^b-\int_a^b v\,du`,
        description: "The product rule in reverse. Choose u to be the factor that gets simpler when differentiated and dv to be what you can integrate. The LIATE priority list — Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential — is a useful first guess for u.",
        example: {
          problem: "Evaluate ∫ x eˣ dx.",
          display: r`u=x,\quad dv=e^x\,dx;\qquad du=dx,\quad v=e^x;\qquad \int xe^x\,dx=xe^x-\int e^x\,dx`,
          answer: r`xe^x-e^x+C=e^x(x-1)+C`
        }
      },
      {
        name: "Powers of sine and cosine",
        tex: r`\begin{gathered}\int\sin^m x\cos^n x\,dx:\quad \begin{cases} n\text{ odd}: & u=\sin x\\ m\text{ odd}: & u=\cos x\\ \text{both even}: & \sin^2x=\frac{1-\cos2x}{2},\ \cos^2x=\frac{1+\cos2x}{2}\end{cases}\\[4pt] \int\sin^2x\,dx=\frac x2-\frac{\sin2x}{4}+C,\qquad \int\cos^2x\,dx=\frac x2+\frac{\sin2x}{4}+C\end{gathered}`,
        description: "If one power is odd, peel off one factor for du and rewrite the rest with sin² + cos² = 1. If both are even, lower the powers with the half-angle identities and integrate repeatedly.",
        example: {
          problem: "Evaluate ∫ sin³x cos²x dx.",
          display: r`u=\cos x,\quad du=-\sin x\,dx;\qquad \int (1-\cos^2x)\cos^2x\,\sin x\,dx=-\int (u^2-u^4)\,du`,
          answer: r`-\frac{\cos^3x}{3}+\frac{\cos^5x}{5}+C`
        }
      },
      {
        name: "Trigonometric substitution",
        tex: r`\begin{array}{c|c|c}\text{Radical form} & \text{Substitution} & \text{Identity used}\\ \hline \sqrt{a^2-x^2} & x=a\sin\theta & 1-\sin^2\theta=\cos^2\theta\\ \sqrt{a^2+x^2} & x=a\tan\theta & 1+\tan^2\theta=\sec^2\theta\\ \sqrt{x^2-a^2} & x=a\sec\theta & \sec^2\theta-1=\tan^2\theta\end{array}`,
        description: "When an integrand contains √(a² ± x²) or √(x² − a²) and ordinary substitution fails, a trig substitution removes the radical. After integrating in θ, draw a right triangle to convert back to x (or use sin 2θ = 2 sin θ cos θ).",
        example: {
          problem: "Evaluate ∫ √(4 − x²) dx.",
          display: r`\begin{aligned}x&=2\sin\theta,\quad dx=2\cos\theta\,d\theta,\quad \sqrt{4-x^2}=2\cos\theta\\ \int\sqrt{4-x^2}\,dx&=\int 4\cos^2\theta\,d\theta=2\theta+\sin2\theta+C\\&=2\theta+2\sin\theta\cos\theta+C\end{aligned}`,
          answer: r`2\sin^{-1}\!\left(\frac x2\right)+\frac{x\sqrt{4-x^2}}{2}+C`
        }
      },
      {
        name: "Partial fractions",
        tex: r`\frac{P(x)}{(x-r_1)(x-r_2)}=\frac{A}{x-r_1}+\frac{B}{x-r_2},\qquad \frac{P(x)}{(x-r)^2}=\frac{A}{x-r}+\frac{B}{(x-r)^2},\qquad \frac{P(x)}{x^2+bx+c}=\frac{Ax+B}{x^2+bx+c}`,
        description: "For a proper rational function (degree of numerator below degree of denominator), factor the denominator completely over the reals and write the appropriate decomposition: distinct linear, repeated linear, or irreducible quadratic. Multiply through and solve for the constants; integrate each simpler fraction.",
        example: {
          problem: "Evaluate ∫ (x + 3)/[(x − 1)(x + 2)] dx.",
          display: r`\frac{x+3}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2};\qquad A=\frac43,\quad B=-\frac13`,
          answer: r`\frac43\ln|x-1|-\frac13\ln|x+2|+C`
        }
      },
      {
        name: "Standard rational and radical integrals",
        tex: r`\begin{gathered}\int\frac{du}{u^2+a^2}=\frac1a\tan^{-1}\!\frac ua+C,\qquad \int\frac{du}{\sqrt{a^2-u^2}}=\sin^{-1}\!\frac ua+C\\[4pt] \int\frac{du}{u^2-a^2}=\frac{1}{2a}\ln\left|\frac{u-a}{u+a}\right|+C,\qquad \int\frac{du}{\sqrt{u^2\pm a^2}}=\ln\left|u+\sqrt{u^2\pm a^2}\right|+C\end{gathered}`,
        description: "Complete the square in a quadratic denominator to reduce it to one of these forms. They are the fastest route for quadratics that do not factor and for radicals with no outside x factor.",
        example: {
          problem: "Evaluate ∫ dx/(x² + 4x + 13).",
          display: r`x^2+4x+13=(x+2)^2+9;\qquad u=x+2,\ a=3\ \Rightarrow\ \frac13\tan^{-1}\!\left(\frac{x+2}{3}\right)+C`,
          answer: r`\frac13\tan^{-1}\!\left(\frac{x+2}{3}\right)+C`
        }
      },
      {
        name: "Improper integrals and the p-test",
        tex: r`\begin{gathered}\int_a^\infty f(x)\,dx=\lim_{t\to\infty}\int_a^t f(x)\,dx,\qquad \int_a^b f(x)\,dx=\lim_{t\to b^-}\int_a^t f(x)\,dx\\[4pt] \int_1^\infty\frac{dx}{x^p}\ \text{converges}\iff p>1,\qquad \int_0^1\frac{dx}{x^p}\ \text{converges}\iff p<1\end{gathered}`,
        description: "An improper integral is defined as a limit; it converges when that limit is finite. Split an integral at an interior infinite discontinuity and require every piece to converge separately. The p-test is the benchmark for comparison tests.",
        example: {
          problem: "Evaluate ∫₁^∞ dx/x² or show that it diverges.",
          display: r`\int_1^\infty\frac{dx}{x^2}=\lim_{t\to\infty}\left[-\frac1x\right]_1^t=\lim_{t\to\infty}\left(1-\frac1t\right)`,
          answer: r`1\quad(\text{converges})`
        }
      },
      {
        name: "Trapezoidal and midpoint rules",
        tex: r`\begin{gathered}T_n=\frac{\Delta x}{2}\Big[f(x_0)+2f(x_1)+\cdots+2f(x_{n-1})+f(x_n)\Big]\\[4pt] M_n=\Delta x\sum_{i=1}^{n}f\!\left(\frac{x_{i-1}+x_i}{2}\right),\qquad \Delta x=\frac{b-a}{n}\end{gathered}`,
        description: "Numerical integration approximates the area by simple shapes. The trapezoidal rule joins consecutive points with straight lines; the midpoint rule uses one rectangle at each subinterval's midpoint. Errors shrink like 1/n² for smooth functions.",
        example: {
          problem: "Approximate ∫₀² x² dx with the trapezoidal rule, n = 4.",
          display: r`\Delta x=\tfrac12,\quad x_i=0,\tfrac12,1,\tfrac32,2;\qquad T_4=\frac{0.5}{2}\Big[0+4+2\left(\tfrac14+1+\tfrac94\right)\Big]`,
          answer: r`T_4=\frac{11}{4}=2.75\quad\left(\text{exact } \tfrac83\approx2.667\right)`
        }
      },
      {
        name: "Simpson's rule and error bounds",
        tex: r`S_n=\frac{\Delta x}{3}\Big[f(x_0)+4f(x_1)+2f(x_2)+4f(x_3)+\cdots+2f(x_{n-2})+4f(x_{n-1})+f(x_n)\Big],\quad n\text{ even}`,
        description: "Simpson's rule fits a parabola through each pair of subintervals and is exact for cubics. For smooth functions its error shrinks like 1/n⁴, so it is far more accurate than the trapezoidal rule for the same n.",
        example: {
          problem: "Apply Simpson's rule to ∫₀² x² dx with n = 4.",
          display: r`S_4=\frac{0.5}{3}\Big[0+4+4\left(\tfrac14+\tfrac94\right)+2(1)\Big]=\frac16\Big[4+10+2\Big]`,
          answer: r`S_4=\frac83\quad(\text{exact for this quadratic})`
        }
      }
    ]
  });

  chapters.push({
    id: "definite-integrals",
    title: "Definite Integrals & Their Applications",
    intro: "The definite integral adds up infinitely many tiny contributions. That single idea measures areas, volumes, lengths, work, averages and probabilities — the formulas below set up each one.",
    formulas: [
      {
        name: "Fundamental Theorem of Calculus",
        tex: r`\text{Part 1: }\frac{d}{dx}\int_a^x f(t)\,dt=f(x)\qquad\text{Part 2: }\int_a^b f(x)\,dx=F(b)-F(a),\quad F'=f`,
        description: "Part 1 says differentiation and accumulation cancel each other. Part 2 is the practical evaluation rule: find any antiderivative F and subtract its endpoint values. The theorem links the two halves of calculus.",
        example: {
          problem: "Evaluate ∫₀² (3x² − 2x + 1) dx.",
          display: r`\int_0^2(3x^2-2x+1)\,dx=\left[x^3-x^2+x\right]_0^2=(8-4+2)-0`,
          answer: r`6`
        }
      },
      {
        name: "Leibniz integral rule (differentiating under the integral)",
        tex: r`\frac{d}{dx}\int_{a(x)}^{b(x)}f(t)\,dt=f(b(x))\,b'(x)-f(a(x))\,a'(x)+\int_{a(x)}^{b(x)}\frac{\partial f}{\partial x}(t,x)\,dt`,
        description: "When the limits depend on x, differentiate by substituting the limits into f times their derivatives, then add the integral of the partial derivative with respect to x. If f does not depend on x, the last term vanishes.",
        example: {
          problem: "Differentiate F(x) = ∫ₓ^{x²} eᵗ dt.",
          display: r`F'(x)=e^{x^2}\cdot\frac{d}{dx}(x^2)-e^{x}\cdot\frac{d}{dx}(x)+\int_x^{x^2}0\,dt`,
          answer: r`F'(x)=2xe^{x^2}-e^x`
        }
      },
      {
        name: "Net change theorem",
        tex: r`\int_a^b F'(x)\,dx=F(b)-F(a),\qquad \text{displacement}=\int_a^b v(t)\,dt,\qquad \text{distance}=\int_a^b|v(t)|\,dt`,
        description: "The integral of a rate of change gives the total change. For motion, integrating velocity gives displacement (net change in position); integrating its absolute value gives total distance travelled, counting back-and-forth motion as positive.",
        example: {
          problem: "A particle has velocity v(t) = 3t² − 6t m/s for 0 ≤ t ≤ 3. Find its displacement and total distance.",
          display: r`\begin{aligned}\text{disp}&=\int_0^3(3t^2-6t)\,dt=\Big[t^3-3t^2\Big]_0^3=0\\ \text{dist}&=\int_0^2|v|\,dt+\int_2^3|v|\,dt=4+4\end{aligned}`,
          answer: r`\text{Displacement }0\text{ m};\quad \text{distance }8\text{ m}.`
        }
      },
      {
        name: "Area between two curves",
        tex: r`A=\int_a^b\left[f_{\text{top}}(x)-f_{\text{bottom}}(x)\right]dx,\qquad A=\int_c^d\left[g_{\text{right}}(y)-g_{\text{left}}(y)\right]dy`,
        description: "Integrate the vertical gap between the upper and lower curves over the interval where they bound the region. If the curves cross, split the integral at each intersection; integrating with respect to y (right minus left) is often simpler for sideways regions.",
        example: {
          problem: "Find the area bounded by y = 2x and y = x².",
          display: r`2x=x^2\Rightarrow x=0,2;\qquad A=\int_0^2(2x-x^2)\,dx=\left[x^2-\frac{x^3}{3}\right]_0^2`,
          answer: r`A=\frac43`
        }
      },
      {
        name: "Volumes by disks and washers",
        tex: r`V=\pi\int_a^b\left[R(x)\right]^2dx\qquad\text{(disks)},\qquad V=\pi\int_a^b\left(\left[R(x)\right]^2-\left[r(x)\right]^2\right)dx\qquad\text{(washers)}`,
        description: "Slice a solid perpendicular to the axis of revolution. Each slice is a disk of radius R, or a washer with outer radius R and inner radius r (the hole). Rotating about the y-axis uses the same formulas with x = R(y) and integration in y.",
        example: {
          problem: "The region under y = √x from x = 0 to x = 4 is rotated about the x-axis. Find its volume.",
          display: r`V=\pi\int_0^4\left(\sqrt x\right)^2dx=\pi\int_0^4 x\,dx=\pi\left[\frac{x^2}{2}\right]_0^4`,
          answer: r`V=8\pi`
        }
      },
      {
        name: "Volumes by cylindrical shells",
        tex: r`V=2\pi\int_a^b x\,f(x)\,dx\quad(\text{about the }y\text{-axis}),\qquad V=2\pi\int_c^d y\,g(y)\,dy\quad(\text{about the }x\text{-axis})`,
        description: "Unroll each thin cylindrical shell of radius x, height f(x) and thickness dx into a flat slab of volume 2πx·f(x) dx. Shells are especially convenient when f is given as y = f(x) but the rotation axis is vertical.",
        example: {
          problem: "The region under y = x², above the x-axis, from x = 0 to x = 1 is rotated about the y-axis. Find the volume.",
          display: r`V=2\pi\int_0^1 x\cdot x^2\,dx=2\pi\int_0^1 x^3\,dx=2\pi\left[\frac{x^4}{4}\right]_0^1`,
          answer: r`V=\frac{\pi}{2}`
        }
      },
      {
        name: "Arc length of a curve",
        tex: r`L=\int_a^b\sqrt{1+\left[f'(x)\right]^2}\,dx,\qquad L=\int_c^d\sqrt{1+\left[g'(y)\right]^2}\,dy,\qquad L=\int_\alpha^\beta\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt`,
        description: "Break the curve into tiny pieces and apply the distance formula; the three versions cover y = f(x), x = g(y) and parametric curves. The integrand is rarely a perfect square, so arc-length integrals often need numerical evaluation or clever simplification.",
        example: {
          problem: "Find the length of y = (2/3)x^(3/2) from x = 0 to x = 3.",
          display: r`y'=\sqrt x;\qquad L=\int_0^3\sqrt{1+x}\,dx=\left[\frac23(1+x)^{3/2}\right]_0^3`,
          answer: r`L=\frac23(8-1)=\frac{14}{3}`
        }
      },
      {
        name: "Area of a surface of revolution",
        tex: r`S=2\pi\int_a^b f(x)\sqrt{1+\left[f'(x)\right]^2}\,dx\quad(\text{about }x\text{-axis}),\qquad S=2\pi\int_a^b x\sqrt{1+\left[f'(x)\right]^2}\,dx\quad(\text{about }y\text{-axis})`,
        description: "Each thin strip of the curve sweeps out a band of circumference 2π(radius) and slant width ds = √(1 + (f′)²) dx. Use the radius appropriate to the axis: f(x) for the x-axis, x for the y-axis (for y = f(x) with 0 ≤ a < b).",
        example: {
          problem: "Rotate y = √x, 0 ≤ x ≤ 4, about the x-axis. Find the surface area.",
          display: r`\begin{aligned}S&=2\pi\int_0^4\sqrt x\sqrt{1+\frac{1}{4x}}\,dx=\pi\int_0^4\sqrt{4x+1}\,dx\\&=\frac{\pi}{6}\left[(4x+1)^{3/2}\right]_0^4\end{aligned}`,
          answer: r`S=\frac{\pi}{6}\left(17\sqrt{17}-1\right)`
        }
      },
      {
        name: "Work done by a variable force",
        tex: r`W=\int_a^b F(x)\,dx,\qquad \text{spring: }F(x)=kx,\quad W=\int_a^b kx\,dx=\frac{k}{2}\left(b^2-a^2\right)`,
        description: "Work is force times distance when the force is constant; when the force varies along the path, integrate it. For a spring, Hooke's law gives F = kx, where x is the displacement from natural length and k is the spring constant (N/m).",
        example: {
          problem: "A force of 40 N stretches a spring 0.1 m from rest. Find the work needed to stretch it from 0.1 m to 0.2 m.",
          display: r`k=\frac{40}{0.1}=400\ \text{N/m};\qquad W=\int_{0.1}^{0.2}400x\,dx=\left[200x^2\right]_{0.1}^{0.2}`,
          answer: r`W=200(0.04-0.01)=6\ \text{J}`
        }
      },
      {
        name: "Average value and the Mean Value Theorem for integrals",
        tex: r`f_{\text{avg}}=\frac{1}{b-a}\int_a^b f(x)\,dx;\qquad \exists\,c\in[a,b]:\ f(c)=\frac{1}{b-a}\int_a^b f(x)\,dx`,
        description: "The average value is the height of a rectangle with the same area as the region under f. For continuous f, the MVT for integrals guarantees that f actually attains this average value somewhere on the interval.",
        example: {
          problem: "Find the average value of f(x) = x² on [0, 3] and the value c where it is attained.",
          display: r`f_{\text{avg}}=\frac13\int_0^3x^2\,dx=\frac13\cdot 9=3;\qquad c^2=3\ \Rightarrow\ c=\sqrt3`,
          answer: r`f_{\text{avg}}=3,\qquad c=\sqrt3\in[0,3]`
        }
      },
      {
        name: "Moments and centroid of a plane region",
        tex: r`m=\rho A,\quad M_y=\rho\int_a^b x\,f(x)\,dx,\quad M_x=\frac{\rho}{2}\int_a^b\left[f(x)\right]^2dx,\quad \bar x=\frac{M_y}{m},\quad \bar y=\frac{M_x}{m}`,
        description: "For a region of uniform density ρ bounded by y = f(x) and the x-axis on [a, b], M_y measures its tendency to rotate about the y-axis and M_x about the x-axis. Their ratios to the mass give the centroid coordinates (x̄, ȳ); for a region between two curves, subtract the lower curve's contribution.",
        example: {
          problem: "Find the centroid of the region under y = √x from x = 0 to x = 1.",
          display: r`A=\int_0^1\sqrt x\,dx=\frac23;\quad \bar x=\frac{1}{A}\int_0^1 x^{3/2}dx=\frac32\cdot\frac25;\quad \bar y=\frac{1}{A}\cdot\frac12\int_0^1 x\,dx=\frac32\cdot\frac14`,
          answer: r`(\bar x,\bar y)=\left(\frac35,\frac38\right)`
        }
      },
      {
        name: "Probability density functions",
        tex: r`f(x)\ge0,\qquad \int_{-\infty}^{\infty}f(x)\,dx=1,\qquad P(a\le X\le b)=\int_a^b f(x)\,dx,\qquad \mu=\int_{-\infty}^{\infty}x\,f(x)\,dx`,
        description: "A continuous random variable is described by a probability density curve. Areas under the curve are probabilities, the total area must be 1, and the mean (expected value) is the balance point of the density. The exponential density is f(t) = λe^(−λt) for t ≥ 0.",
        example: {
          problem: "For the exponential density f(t) = λe^(−λt), t ≥ 0, verify the total probability and find the mean.",
          display: r`\int_0^\infty\lambda e^{-\lambda t}dt=\left[-e^{-\lambda t}\right]_0^\infty=1;\qquad \int_0^\infty t\lambda e^{-\lambda t}dt\overset{\text{parts}}{=}\frac1\lambda`,
          answer: r`\text{Total probability }1;\qquad \mu=\frac1\lambda`
        }
      }
    ]
  });
})();
