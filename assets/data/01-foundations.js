/* Calculus Atlas — Part 1: Prerequisites, Limits, Derivative Foundations */
(() => {
  const r = String.raw;
  const chapters = (window.CALC_CHAPTERS = window.CALC_CHAPTERS || []);

  chapters.push({
    id: "prerequisites",
    title: "Prerequisite Toolkit",
    intro: "Calculus runs on algebra, functions and trigonometry. These are the identities and formulas you will reuse in almost every later chapter — keep them within reach.",
    formulas: [
      {
        name: "Slope and equations of a line",
        tex: r`m=\frac{y_2-y_1}{x_2-x_1},\qquad y-y_1=m(x-x_1),\qquad y=mx+b`,
        description: "Slope measures steepness. Point–slope and slope–intercept forms write the equation of a non-vertical line. Parallel lines share a slope; perpendicular slopes are negative reciprocals.",
        example: {
          problem: "Find the equation of the line through (2, 5) and (6, 13).",
          display: r`\begin{aligned} m&=\frac{13-5}{6-2}=2\\ y-5&=2(x-2)\end{aligned}`,
          answer: r`y=2x+1`
        }
      },
      {
        name: "Quadratic formula",
        tex: r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a},\qquad \Delta=b^2-4ac`,
        description: "Solves ax² + bx + c = 0 (a ≠ 0). The discriminant Δ decides the number of real roots: Δ > 0 gives two, Δ = 0 gives one, and Δ < 0 gives none.",
        example: {
          problem: "Solve 2x² − 5x − 3 = 0.",
          display: r`x=\frac{5\pm\sqrt{(-5)^2-4(2)(-3)}}{2(2)}=\frac{5\pm 7}{4}`,
          answer: r`x=3\ \text{ or }\ x=-\tfrac12`
        }
      },
      {
        name: "Exponent laws",
        tex: r`a^m a^n=a^{m+n},\quad \frac{a^m}{a^n}=a^{m-n},\quad (a^m)^n=a^{mn},\quad a^{-n}=\frac1{a^n},\quad a^{m/n}=\sqrt[n]{a^m}`,
        description: "Rules for combining powers with the same positive base. They underpin every derivative and integral of powers, exponentials and logarithms.",
        example: {
          problem: "Simplify (8^(2/3))(2^(−2)).",
          display: r`\left(8^{2/3}\right)\left(2^{-2}\right)=\left(\sqrt[3]{8}\right)^2\cdot\frac14=4\cdot\frac14=1`,
          answer: r`1`
        }
      },
      {
        name: "Logarithm laws",
        tex: r`\begin{gathered}\log_b(xy)=\log_b x+\log_b y,\qquad \log_b\!\left(\frac xy\right)=\log_b x-\log_b y\\ \log_b(x^k)=k\log_b x,\qquad \log_b x=\frac{\ln x}{\ln b},\qquad b^{\log_b x}=x\end{gathered}`,
        description: "Logarithms turn products into sums and powers into factors. Use the change-of-base rule when a calculator or derivative only offers natural logarithms.",
        example: {
          problem: "Evaluate log₂ 40 − log₂ 5.",
          display: r`\log_2 40-\log_2 5=\log_2\!\left(\frac{40}{5}\right)=\log_2 8=3`,
          answer: r`3`
        }
      },
      {
        name: "Trigonometric identities",
        tex: r`\begin{gathered}\sin^2\theta+\cos^2\theta=1,\qquad 1+\tan^2\theta=\sec^2\theta,\qquad 1+\cot^2\theta=\csc^2\theta\\ \sin 2\theta=2\sin\theta\cos\theta,\qquad \cos 2\theta=\cos^2\theta-\sin^2\theta=1-2\sin^2\theta\end{gathered}`,
        description: "The Pythagorean identities and double-angle formulas simplify derivatives and integrals involving trigonometric functions. The sin² form of cos 2θ lets you trade cos² for sin² when integrating.",
        example: {
          problem: "If sin θ = 3/5 and θ is acute, find cos 2θ.",
          display: r`\cos 2\theta=1-2\sin^2\theta=1-2\left(\frac35\right)^2=1-\frac{18}{25}=\frac{7}{25}`,
          answer: r`\cos 2\theta=\tfrac{7}{25}`
        }
      },
      {
        name: "Algebraic identities and rationalizing",
        tex: r`\begin{gathered}(a\pm b)^2=a^2\pm2ab+b^2,\qquad (a+b)(a-b)=a^2-b^2\\ a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2),\qquad \frac{1}{\sqrt u+\sqrt v}=\frac{\sqrt u-\sqrt v}{u-v}\end{gathered}`,
        description: "Factoring and conjugate tricks clear the 0/0 forms that appear in limit and derivative definitions. Multiply by the conjugate to move a square root out of a denominator.",
        example: {
          problem: "Rationalize the denominator of 1/(√5 − 2).",
          display: r`\frac{1}{\sqrt5-2}\cdot\frac{\sqrt5+2}{\sqrt5+2}=\frac{\sqrt5+2}{5-4}`,
          answer: r`\sqrt5+2`
        }
      },
      {
        name: "Key trigonometric values",
        tex: r`\begin{array}{c|ccccc}\theta & 0 & \frac{\pi}{6} & \frac{\pi}{4} & \frac{\pi}{3} & \frac{\pi}{2}\\ \hline \sin\theta & 0 & \frac12 & \frac{\sqrt2}{2} & \frac{\sqrt3}{2} & 1\\ \cos\theta & 1 & \frac{\sqrt3}{2} & \frac{\sqrt2}{2} & \frac12 & 0\\ \tan\theta & 0 & \frac{1}{\sqrt3} & 1 & \sqrt3 & \text{und.}\end{array}`,
        description: "First-quadrant values on the unit circle. Reference angles and the ASTC sign pattern extend them to every quadrant, so many calculus answers can be kept exact.",
        example: {
          problem: "Find the exact value of sin(5π/6).",
          display: r`\frac{5\pi}{6}=\pi-\frac{\pi}{6}\ \Rightarrow\ \sin\frac{5\pi}{6}=\sin\frac{\pi}{6}`,
          answer: r`\sin\frac{5\pi}{6}=\frac12`
        }
      },
      {
        name: "Binomial theorem",
        tex: r`(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k,\qquad \binom{n}{k}=\frac{n!}{k!(n-k)!}`,
        description: "Expands a power of a binomial when n is a non-negative integer. The same coefficients reappear in the binomial series for (1 + x)^k, where the exponent may be any real number.",
        example: {
          problem: "Find the coefficient of x³ in (1 + 2x)⁵.",
          display: r`\binom{5}{3}(2x)^3=10\cdot 8x^3=80x^3`,
          answer: r`80`
        }
      }
    ]
  });

  chapters.push({
    id: "limits-continuity",
    title: "Limits & Continuity",
    intro: "Limits describe where a function is heading, even when the destination itself is undefined. They are the foundation for derivatives, integrals and every notion of convergence that follows.",
    formulas: [
      {
        name: "Limit laws",
        tex: r`\begin{gathered}\lim_{x\to a}[f(x)\pm g(x)]=\lim_{x\to a}f(x)\pm\lim_{x\to a}g(x),\qquad \lim_{x\to a}[cf(x)]=c\lim_{x\to a}f(x)\\ \lim_{x\to a}[f(x)g(x)]=\lim_{x\to a}f(x)\cdot\lim_{x\to a}g(x),\qquad \lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}\quad(\lim_{x\to a}g(x)\neq0)\end{gathered}`,
        description: "Limits respect sums, differences, constant multiples, products, quotients and powers whenever the individual limits exist and the denominator does not vanish.",
        example: {
          problem: "Evaluate lim(x→2) (3x² − 4x + 1).",
          display: r`\lim_{x\to2}\left(3x^2-4x+1\right)=3(2)^2-4(2)+1`,
          answer: r`5`
        }
      },
      {
        name: "One-sided limits and existence",
        tex: r`\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L`,
        description: "A two-sided limit exists exactly when both one-sided limits exist and agree. If the left and right approaches give different values, or either fails to exist, the limit does not exist.",
        example: {
          problem: "Does lim(x→0) |x|/x exist?",
          display: r`\lim_{x\to0^+}\frac{|x|}{x}=1,\qquad \lim_{x\to0^-}\frac{|x|}{x}=-1`,
          answer: r`\text{No — the limit does not exist (jump discontinuity).}`
        }
      },
      {
        name: "Indeterminate forms and cancellation",
        tex: r`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f(x)/(x-a)}{g(x)/(x-a)}\qquad\text{when }f(a)=g(a)=0`,
        description: "If direct substitution gives 0/0, factor and cancel the common factor, rationalize a radical, or combine fractions. A finite value after simplification is the limit.",
        example: {
          problem: "Evaluate lim(x→3) (x² − 9)/(x − 3).",
          display: r`\lim_{x\to3}\frac{(x-3)(x+3)}{x-3}=\lim_{x\to3}(x+3)`,
          answer: r`6`
        }
      },
      {
        name: "Special trigonometric limits",
        tex: r`\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to0}\frac{1-\cos x}{x}=0,\qquad \lim_{x\to0}\frac{\tan x}{x}=1`,
        description: "The fundamental trig limits, valid in radians. They turn sin(ax)/x-type expressions into finite values and are the backbone of the derivative of sin x.",
        example: {
          problem: "Evaluate lim(x→0) sin(5x)/(3x).",
          display: r`\lim_{x\to0}\frac{\sin 5x}{3x}=\lim_{x\to0}\frac{\sin 5x}{5x}\cdot\frac{5}{3}=1\cdot\frac53`,
          answer: r`\frac53`
        }
      },
      {
        name: "The number e and exponential limits",
        tex: r`\lim_{x\to0}(1+x)^{1/x}=e,\qquad \lim_{n\to\infty}\left(1+\frac1n\right)^n=e,\qquad \lim_{x\to0}\frac{e^x-1}{x}=1`,
        description: "Two classic definitions of Euler’s number e ≈ 2.71828. The third limit is the derivative of eˣ at x = 0 and leads directly to (eˣ)′ = eˣ.",
        example: {
          problem: "Evaluate lim(x→0) (1 + 2x)^(1/x).",
          display: r`\lim_{x\to0}(1+2x)^{1/x}=\lim_{u\to0}\left[(1+u)^{1/u}\right]^2\quad(u=2x)`,
          answer: r`e^2`
        }
      },
      {
        name: "Squeeze theorem",
        tex: r`g(x)\le f(x)\le h(x)\ \text{ near }a,\qquad \lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L\ \Longrightarrow\ \lim_{x\to a}f(x)=L`,
        description: "If a function is trapped between two others that approach the same value, it must approach that value too. It is the standard tool for oscillating functions multiplied by something small.",
        example: {
          problem: "Evaluate lim(x→0) x² sin(1/x).",
          display: r`-x^2\le x^2\sin\frac1x\le x^2,\qquad \lim_{x\to0}\left(\pm x^2\right)=0`,
          answer: r`0`
        }
      },
      {
        name: "Limits at infinity and asymptotes",
        tex: r`\lim_{x\to\infty}\frac1{x^p}=0\ (p>0),\qquad \lim_{x\to\pm\infty}\frac{a_nx^n+\cdots}{b_mx^m+\cdots}=\begin{cases}0, & n<m\\[2pt] \dfrac{a_n}{b_m}, & n=m\\[4pt] \pm\infty, & n>m\end{cases}`,
        description: "Compare the highest powers to find the end behaviour of a rational function. The line y = L is a horizontal asymptote; x = a is a vertical asymptote when the limit at a is infinite.",
        example: {
          problem: "Evaluate lim(x→∞) (3x² − 2x)/(5x² + 1).",
          display: r`\lim_{x\to\infty}\frac{3x^2-2x}{5x^2+1}=\lim_{x\to\infty}\frac{3-\frac2x}{5+\frac1{x^2}}=\frac35`,
          answer: r`\frac35\quad\left(\text{horizontal asymptote }y=\tfrac35\right)`
        }
      },
      {
        name: "Continuity at a point",
        tex: r`f\text{ is continuous at }a\iff \lim_{x\to a}f(x)=f(a)`,
        description: "Three conditions in one: f(a) is defined, the limit as x → a exists, and the two are equal. Removable, jump and infinite discontinuities each fail in a different way.",
        example: {
          problem: "Find k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2 and f(2) = k is continuous at x = 2.",
          display: r`\lim_{x\to2}\frac{(x-2)(x+2)}{x-2}=\lim_{x\to2}(x+2)=4`,
          answer: r`k=4`
        }
      },
      {
        name: "Intermediate Value Theorem",
        tex: r`f\text{ continuous on }[a,b],\quad N\text{ between }f(a)\text{ and }f(b)\ \Longrightarrow\ \exists\,c\in(a,b):\ f(c)=N`,
        description: "A continuous function on a closed interval takes every value between its endpoint values. In particular, a sign change guarantees a root somewhere in the interval.",
        example: {
          problem: "Show that x³ + x − 1 = 0 has a root in (0, 1).",
          display: r`f(x)=x^3+x-1:\qquad f(0)=-1<0,\quad f(1)=1>0`,
          answer: r`\text{By the IVT, a root lies in }(0,1).`
        }
      }
    ]
  });

  chapters.push({
    id: "derivative-foundations",
    title: "Derivatives: Definition & Rules",
    intro: "The derivative measures how fast something changes. Start with the limit definition and build up the rules — power, product, quotient, chain and implicit — that make differentiation fast.",
    formulas: [
      {
        name: "Definition of the derivative",
        tex: r`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}=\lim_{t\to x}\frac{f(t)-f(x)}{t-x}`,
        description: "The derivative is the instantaneous rate of change: the limit of average rates over shrinking intervals. Geometrically, it is the slope of the tangent line at (x, f(x)).",
        example: {
          problem: "Use the definition to differentiate f(x) = x².",
          display: r`\begin{aligned}f'(x)&=\lim_{h\to0}\frac{(x+h)^2-x^2}{h}=\lim_{h\to0}\frac{2xh+h^2}{h}\\&=\lim_{h\to0}(2x+h)\end{aligned}`,
          answer: r`f'(x)=2x`
        }
      },
      {
        name: "Differentiability, continuity and the tangent line",
        tex: r`\text{Differentiable at }a\ \Rightarrow\ \text{continuous at }a,\qquad m_{\text{tan}}=f'(a),\qquad y-f(a)=f'(a)(x-a)`,
        description: "Differentiability is stronger than continuity: a corner, cusp or vertical tangent breaks it. The derivative at a point is the slope of the tangent line there.",
        example: {
          problem: "Find the tangent line to f(x) = x³ at x = 1.",
          display: r`f(1)=1,\qquad f'(x)=3x^2\ \Rightarrow\ f'(1)=3,\qquad y-1=3(x-1)`,
          answer: r`y=3x-2`
        }
      },
      {
        name: "Constant and power rule",
        tex: r`\frac{d}{dx}(c)=0,\qquad \frac{d}{dx}\left(x^n\right)=nx^{n-1}\quad(n\in\mathbb{R})`,
        description: "The exponent comes down in front and decreases by one. The rule holds for every constant exponent: positive, negative, fractional or irrational.",
        example: {
          problem: "Differentiate f(x) = 5x⁴ − 2√x + 7.",
          display: r`\begin{aligned}f'(x)&=5(4x^3)-2\left(\tfrac12x^{-1/2}\right)+0\\&=20x^3-x^{-1/2}\end{aligned}`,
          answer: r`f'(x)=20x^3-\frac{1}{\sqrt{x}}`
        }
      },
      {
        name: "Constant multiple and sum rules",
        tex: r`\frac{d}{dx}\left[cf(x)\right]=cf'(x),\qquad \frac{d}{dx}\left[f(x)\pm g(x)\right]=f'(x)\pm g'(x)`,
        description: "Differentiation is linear: constants pass through unchanged and terms are handled one at a time. Together with the power rule, this differentiates any polynomial on sight.",
        example: {
          problem: "Differentiate g(x) = 3x² − 4x + 9.",
          display: r`g'(x)=3(2x)-4(1)+0`,
          answer: r`g'(x)=6x-4`
        }
      },
      {
        name: "Product rule",
        tex: r`\frac{d}{dx}\left[f(x)g(x)\right]=f'(x)g(x)+f(x)g'(x)`,
        description: "Differentiate each factor in turn and add the two results. The rule is symmetric, so the order of the two terms does not matter.",
        example: {
          problem: "Differentiate y = x²eˣ.",
          display: r`\frac{dy}{dx}=(2x)e^x+x^2(e^x)`,
          answer: r`\frac{dy}{dx}=e^x\left(x^2+2x\right)`
        }
      },
      {
        name: "Quotient rule",
        tex: r`\frac{d}{dx}\!\left[\frac{f(x)}{g(x)}\right]=\frac{f'(x)g(x)-f(x)g'(x)}{\left[g(x)\right]^2}\qquad(g(x)\neq0)`,
        description: "The numerator is “bottom times derivative of top minus top times derivative of bottom”; the denominator is the bottom squared. A common mnemonic is low·d-high − high·d-low over low².",
        example: {
          problem: "Differentiate y = (sin x)/x.",
          display: r`\frac{dy}{dx}=\frac{(\cos x)(x)-(\sin x)(1)}{x^2}`,
          answer: r`\frac{dy}{dx}=\frac{x\cos x-\sin x}{x^2}`
        }
      },
      {
        name: "Chain rule",
        tex: r`\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x),\qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`,
        description: "For a composition, differentiate the outside function at the inside value and multiply by the derivative of the inside. Peeling the layers from outside in is the most common derivative technique.",
        example: {
          problem: "Differentiate y = (3x² + 1)⁵.",
          display: r`\frac{dy}{dx}=5(3x^2+1)^4\cdot\frac{d}{dx}\left(3x^2+1\right)=5(3x^2+1)^4(6x)`,
          answer: r`\frac{dy}{dx}=30x\left(3x^2+1\right)^4`
        }
      },
      {
        name: "Higher-order derivatives",
        tex: r`f''(x)=\frac{d}{dx}f'(x),\qquad f^{(n)}(x)=\frac{d^ny}{dx^n},\qquad \frac{d^2y}{dx^2}=\frac{d}{dx}\!\left(\frac{dy}{dx}\right)`,
        description: "Differentiate repeatedly: the second derivative measures how the slope itself changes (concavity), the third measures how concavity changes, and so on. They drive Taylor series and motion problems.",
        example: {
          problem: "Find f″ and f‴ for f(x) = x⁵ − 3x³.",
          display: r`\begin{aligned}f'(x)&=5x^4-9x^2\\ f''(x)&=20x^3-18x\\ f'''(x)&=60x^2-18\end{aligned}`,
          answer: r`f''(x)=20x^3-18x,\qquad f'''(x)=60x^2-18`
        }
      },
      {
        name: "Implicit differentiation",
        tex: r`\frac{d}{dx}F(x,y)=0\ \Longrightarrow\ \frac{dy}{dx}=-\frac{F_x}{F_y}\qquad(F_y\neq0)`,
        description: "When y is defined implicitly by an equation, differentiate both sides with respect to x, treat y as a function of x (chain rule), and solve for dy/dx. The formula version follows from the chain rule.",
        example: {
          problem: "Find dy/dx if x² + y² = 25.",
          display: r`2x+2y\frac{dy}{dx}=0\ \Longrightarrow\ \frac{dy}{dx}=-\frac{x}{y}`,
          answer: r`\frac{dy}{dx}=-\frac{x}{y}`
        }
      }
    ]
  });
})();
