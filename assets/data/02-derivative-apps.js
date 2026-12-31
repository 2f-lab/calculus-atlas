/* Calculus Atlas — Part 2: Elementary Derivatives, Applications of Differentiation */
(() => {
  const r = String.raw;
  const chapters = (window.CALC_CHAPTERS = window.CALC_CHAPTERS || []);

  chapters.push({
    id: "elementary-derivatives",
    title: "Derivatives of Elementary Functions",
    intro: "Every standard function comes with a derivative. Learn the core six trigonometric, inverse trigonometric, exponential, logarithmic and hyperbolic rules, then combine them with the chain rule from Chapter 3.",
    formulas: [
      {
        name: "Derivatives of the six trigonometric functions",
        tex: r`\begin{aligned}\frac{d}{dx}\sin x&=\cos x & \frac{d}{dx}\cos x&=-\sin x\\[5pt] \frac{d}{dx}\tan x&=\sec^2 x & \frac{d}{dx}\cot x&=-\csc^2 x\\[5pt] \frac{d}{dx}\sec x&=\sec x\tan x & \frac{d}{dx}\csc x&=-\csc x\cot x\end{aligned}`,
        description: "Angles are measured in radians. The derivatives of the three “co-” functions all carry a minus sign; the chain rule adds a factor of the inner derivative whenever the angle is a function of x.",
        example: {
          problem: "Differentiate y = 3 sin x − 2 tan x + 4 cos x.",
          display: r`y'=3\cos x-2\sec^2 x+4(-\sin x)`,
          answer: r`y'=3\cos x-2\sec^2 x-4\sin x`
        }
      },
      {
        name: "Derivatives of inverse trigonometric functions",
        tex: r`\begin{aligned}\frac{d}{dx}\sin^{-1}x&=\frac{1}{\sqrt{1-x^2}} & \frac{d}{dx}\cos^{-1}x&=-\frac{1}{\sqrt{1-x^2}}\\[5pt] \frac{d}{dx}\tan^{-1}x&=\frac{1}{1+x^2} & \frac{d}{dx}\cot^{-1}x&=-\frac{1}{1+x^2}\\[5pt] \frac{d}{dx}\sec^{-1}x&=\frac{1}{|x|\sqrt{x^2-1}} & \frac{d}{dx}\csc^{-1}x&=-\frac{1}{|x|\sqrt{x^2-1}}\end{aligned}`,
        description: "The inverse trig derivatives turn trigonometric expressions into algebraic ones. Remember that sin⁻¹ x is the inverse sine (arcsin), not 1/sin x, and that the inner function still requires the chain rule.",
        example: {
          problem: "Differentiate y = arctan(3x) + arcsin x.",
          display: r`y'=\frac{3}{1+(3x)^2}+\frac{1}{\sqrt{1-x^2}}`,
          answer: r`y'=\frac{3}{1+9x^2}+\frac{1}{\sqrt{1-x^2}}`
        }
      },
      {
        name: "Exponential and logarithm derivatives",
        tex: r`\frac{d}{dx}e^x=e^x,\qquad \frac{d}{dx}a^x=a^x\ln a,\qquad \frac{d}{dx}\ln x=\frac1x,\qquad \frac{d}{dx}\log_a x=\frac{1}{x\ln a}`,
        description: "The exponential eˣ is its own derivative, and ln x is the function whose derivative fills the missing 1/x in the power rule. For any other base, multiply by ln a. With the chain rule, d/dx ln|u| = u′/u.",
        example: {
          problem: "Differentiate y = e^(2x) ln x.",
          display: r`\begin{aligned}y'&=\frac{d}{dx}\left(e^{2x}\right)\cdot\ln x+e^{2x}\cdot\frac{d}{dx}(\ln x)\\&=2e^{2x}\ln x+e^{2x}\cdot\frac1x\end{aligned}`,
          answer: r`y'=e^{2x}\left(2\ln x+\frac1x\right)`
        }
      },
      {
        name: "Hyperbolic function derivatives",
        tex: r`\begin{aligned}\frac{d}{dx}\sinh x&=\cosh x & \frac{d}{dx}\cosh x&=\sinh x\\[5pt] \frac{d}{dx}\tanh x&=\operatorname{sech}^2 x & \frac{d}{dx}\coth x&=-\operatorname{csch}^2 x\\[5pt] \frac{d}{dx}\operatorname{sech}x&=-\operatorname{sech}x\tanh x & \frac{d}{dx}\operatorname{csch}x&=-\operatorname{csch}x\coth x\end{aligned}`,
        description: "Hyperbolic functions mirror the trigonometric rules but without the alternating signs (and with a minus on the derivative of cosh). They describe hanging cables, special relativity and exponential growth combinations.",
        example: {
          problem: "Differentiate y = sinh(x²) + tanh(3x).",
          display: r`y'=\cosh(x^2)\cdot 2x+3\operatorname{sech}^2(3x)`,
          answer: r`y'=2x\cosh(x^2)+3\operatorname{sech}^2(3x)`
        }
      },
      {
        name: "Inverse hyperbolic function derivatives",
        tex: r`\begin{aligned}\frac{d}{dx}\sinh^{-1}x&=\frac{1}{\sqrt{x^2+1}} & \frac{d}{dx}\cosh^{-1}x&=\frac{1}{\sqrt{x^2-1}}\ (x>1)\\[5pt] \frac{d}{dx}\tanh^{-1}x&=\frac{1}{1-x^2}\ (|x|<1) & \frac{d}{dx}\coth^{-1}x&=\frac{1}{1-x^2}\ (|x|>1)\end{aligned}`,
        description: "The inverse hyperbolic derivatives are rational or square-root functions, which makes them ideal for integrating expressions involving √(x² ± a²). The notation sinh⁻¹ x means arsinh x, not 1/sinh x.",
        example: {
          problem: "Differentiate y = sinh⁻¹(x/2).",
          display: r`y'=\frac{1}{\sqrt{(x/2)^2+1}}\cdot\frac12=\frac{1/2}{\sqrt{\frac{x^2+4}{4}}}`,
          answer: r`y'=\frac{1}{\sqrt{x^2+4}}`
        }
      },
      {
        name: "Logarithmic differentiation",
        tex: r`y=f(x)^{g(x)}\ \Longrightarrow\ \ln y=g(x)\ln f(x)\ \Longrightarrow\ \frac{y'}{y}=g'(x)\ln f(x)+g(x)\frac{f'(x)}{f(x)}`,
        description: "For a variable raised to a variable power, or a messy product of many factors, take the natural logarithm of both sides first, differentiate implicitly, then multiply by y. This turns powers into products and products into sums.",
        example: {
          problem: "Differentiate y = xˣ for x > 0.",
          display: r`\ln y=x\ln x\ \Longrightarrow\ \frac{y'}{y}=\ln x+x\cdot\frac1x=\ln x+1`,
          answer: r`y'=x^x(\ln x+1)`
        }
      },
      {
        name: "Derivative of an inverse function",
        tex: r`\left(f^{-1}\right)'(b)=\frac{1}{f'(a)}\qquad\text{where }f(a)=b,\ f'(a)\neq0`,
        description: "The graph of f⁻¹ is the reflection of the graph of f across y = x, so its slope at b is the reciprocal of the original slope at a. You never need a formula for f⁻¹ itself.",
        example: {
          problem: "If f(x) = x³ + 2, find (f⁻¹)′(10).",
          display: r`f(2)=10\ \Rightarrow\ a=2,\qquad f'(x)=3x^2\ \Rightarrow\ f'(2)=12`,
          answer: r`\left(f^{-1}\right)'(10)=\frac{1}{12}`
        }
      },
      {
        name: "Derivative of a general power and absolute value",
        tex: r`\frac{d}{dx}\left|x\right|=\frac{x}{|x|}=\operatorname{sgn}x\ (x\neq0),\qquad \frac{d}{dx}\left|u\right|=\frac{u}{|u|}u'=\operatorname{sgn}(u)\,u'` ,
        description: "The absolute value function is not differentiable at its corner x = 0. Elsewhere its derivative is +1 on the right and −1 on the left, which the sign function records in a single expression.",
        example: {
          problem: "Differentiate y = |x² − 9| at x = 4 and state where it is not differentiable.",
          display: r`x^2-9>0\text{ at }x=4\ \Rightarrow\ y=x^2-9,\qquad y'=2x`,
          answer: r`y'(4)=8;\ \text{not differentiable at }x=\pm3.`
        }
      }
    ]
  });

  chapters.push({
    id: "applications-differentiation",
    title: "Applications of Differentiation",
    intro: "Derivatives answer practical questions: where a function peaks, how fast a shadow grows, when a curve bends, and how accurately a linear approximation estimates a value. These are the theorems and recipes behind those answers.",
    formulas: [
      {
        name: "Critical points and the closed-interval method",
        tex: r`c\text{ is critical if }f'(c)=0\text{ or }f'(c)\text{ is undefined};\qquad \text{Absolute extrema on }[a,b]:\ \max/\min\text{ among }f(a),\,f(b),\,f(c)`,
        description: "A continuous function on a closed interval attains its largest and smallest values. They can only occur at endpoints or at critical points in the interior, so a single list of candidate values settles the question.",
        example: {
          problem: "Find the absolute maximum and minimum of f(x) = x³ − 3x on [0, 2].",
          display: r`f'(x)=3x^2-3=0\ \Rightarrow\ x=1\ (\text{in }[0,2]);\qquad f(0)=0,\ f(1)=-2,\ f(2)=2`,
          answer: r`\text{Maximum }2\text{ at }x=2;\quad \text{minimum }-2\text{ at }x=1.`
        }
      },
      {
        name: "Rolle's theorem and the Mean Value Theorem",
        tex: r`\begin{gathered}\text{Rolle: }f(a)=f(b)\ \Rightarrow\ \exists\,c\in(a,b):\ f'(c)=0\\[4pt] \text{MVT: }\exists\,c\in(a,b):\ f'(c)=\frac{f(b)-f(a)}{b-a}\end{gathered}`,
        description: "Both require f continuous on [a, b] and differentiable on (a, b). Rolle says a flat tangent exists somewhere between two equal heights; the MVT says some tangent is parallel to the secant line joining the endpoints.",
        example: {
          problem: "Verify the MVT for f(x) = x² on [1, 3] and find c.",
          display: r`\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4,\qquad f'(c)=2c=4`,
          answer: r`c=2\in(1,3)`
        }
      },
      {
        name: "First derivative test: increasing and decreasing",
        tex: r`\begin{aligned}&f'(x)>0\text{ on an interval}\ \Rightarrow\ f\text{ is increasing there}\\&f'(x)<0\text{ on an interval}\ \Rightarrow\ f\text{ is decreasing there}\end{aligned}`,
        description: "Sign changes of f′ classify critical points. If f′ changes from + to − at c, f has a local maximum; from − to +, a local minimum; if the sign does not change, c is neither (for example x³ at 0).",
        example: {
          problem: "Find where f(x) = x³ − 3x is increasing or decreasing and classify its critical points.",
          display: r`f'(x)=3(x-1)(x+1);\qquad f'>0\text{ on }(-\infty,-1)\cup(1,\infty),\quad f'<0\text{ on }(-1,1)`,
          answer: r`\text{Local max at }x=-1,\ \text{local min at }x=1.`
        }
      },
      {
        name: "Concavity, inflection points and the second derivative test",
        tex: r`f''(x)>0\Rightarrow\text{concave up},\quad f''(x)<0\Rightarrow\text{concave down};\qquad f'(c)=0,\ f''(c)>0\Rightarrow\text{local min},\ f''(c)<0\Rightarrow\text{local max}`,
        description: "f″ describes how the slope changes. An inflection point is where concavity switches (and f″ changes sign or is undefined). If f″(c) = 0, the second derivative test is inconclusive — fall back on the first derivative test.",
        example: {
          problem: "Find the inflection point of f(x) = x³ − 6x² + 5x.",
          display: r`f'(x)=3x^2-12x+5,\qquad f''(x)=6x-12=0\ \Rightarrow\ x=2`,
          answer: r`f''\text{ changes sign at }x=2:\quad \text{inflection point }(2,-6).`
        }
      },
      {
        name: "L'Hôpital's rule",
        tex: r`\lim_{x\to a}\frac{f(x)}{g(x)}\ \left(\text{type }\frac00\text{ or }\frac{\infty}{\infty}\right)=\lim_{x\to a}\frac{f'(x)}{g'(x)}`,
        description: "For a 0/0 or ∞/∞ indeterminate form, differentiate numerator and denominator separately — never apply the quotient rule. Apply repeatedly if needed, and rewrite other indeterminate forms (0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰) as a fraction or use logarithms first.",
        example: {
          problem: "Evaluate lim(x→0) (1 − cos x)/x².",
          display: r`\lim_{x\to0}\frac{1-\cos x}{x^2}\overset{\frac00}{=}\lim_{x\to0}\frac{\sin x}{2x}\overset{\frac00}{=}\lim_{x\to0}\frac{\cos x}{2}`,
          answer: r`\frac12`
        }
      },
      {
        name: "Linear approximation and differentials",
        tex: r`L(x)=f(a)+f'(a)(x-a),\qquad f(a+\Delta x)\approx f(a)+f'(a)\Delta x,\qquad dy=f'(x)\,dx`,
        description: "Near a chosen base point a, the tangent line is the best linear stand-in for the curve. The differential dy estimates the true change Δy = f(a + Δx) − f(a) when Δx is small; the error is about ½f″(c)(Δx)².",
        example: {
          problem: "Use a linear approximation to estimate √(9.1).",
          display: r`f(x)=\sqrt x,\ a=9,\ f'(x)=\frac{1}{2\sqrt x},\ f'(9)=\frac16;\qquad L(9.1)=3+\frac16(0.1)`,
          answer: r`\sqrt{9.1}\approx 3.0167\quad(\text{true value }3.01662\ldots)`
        }
      },
      {
        name: "Related rates",
        tex: r`\frac{d}{dt}\Big[F(x(t),y(t))\Big]=F_x\,\frac{dx}{dt}+F_y\,\frac{dy}{dt},\qquad \text{differentiate the relation, then solve for the unknown rate}`,
        description: "Draw a diagram, name the changing quantities, write an equation relating them, and differentiate both sides with respect to time t using the chain rule. Substitute the instantaneous values only after differentiating — never before.",
        example: {
          problem: "A square's side s grows at 2 cm/s. How fast is its area A changing when s = 5 cm?",
          display: r`A=s^2\ \Rightarrow\ \frac{dA}{dt}=2s\,\frac{ds}{dt}=2(5)(2)`,
          answer: r`\frac{dA}{dt}=20\ \text{cm}^2/\text{s}`
        }
      },
      {
        name: "Optimization strategy",
        tex: r`\text{Maximize/minimize }Q(x)\text{ on its domain}:\quad Q'(x)=0\ \text{or undefined};\quad \text{test with }Q'\text{ or }Q''\text{ (or endpoints)}`,
        description: "Translate the word problem into a single-variable function, including the constraint. State a realistic domain, differentiate, solve, and verify that the critical point really is the desired maximum or minimum before answering the question asked.",
        example: {
          problem: "A farmer has 200 m of fence for a rectangular pen. What dimensions maximize the area?",
          display: r`2x+2y=200\Rightarrow y=100-x,\qquad A=x(100-x)=100x-x^2;\qquad A'=100-2x=0`,
          answer: r`x=50\text{ m},\ y=50\text{ m};\quad A_{\max}=2500\text{ m}^2\ (\text{a square}).`
        }
      },
      {
        name: "Newton's method",
        tex: r`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},\qquad n=0,1,2,\ldots`,
        description: "Start with a good guess near the root and repeatedly slide down the tangent line to its x-intercept. Convergence is usually quadratic, but bad starting points, horizontal tangents or symmetric traps can make the sequence diverge or cycle.",
        example: {
          problem: "Use Newton's method with x₀ = 2 to approximate √5 (root of x² − 5 = 0), one step.",
          display: r`x_1=2-\frac{2^2-5}{2(2)}=2-\frac{-1}{4}`,
          answer: r`x_1=2.25\quad(\sqrt5=2.23607\ldots)`
        }
      },
      {
        name: "Growth rates and other indeterminate forms",
        tex: r`\ln x\ll x^p\ll a^x\ll x^x\quad(x\to\infty,\ p>0,\ a>1);\qquad 0\cdot\infty\to\frac{f}{1/g}\ \left(\frac00\right),\quad \infty-\infty\to\text{combine},\quad 1^\infty,0^0,\infty^0\to e^{\lim g\ln f}`,
        description: "Logarithms grow slower than any positive power, exponentials outrun every power, and xˣ beats them all. For 0·∞ and ∞−∞, rewrite as a fraction or factor; for exponential forms, take ln and evaluate the resulting 0·∞ limit.",
        example: {
          problem: "Evaluate lim(x→0⁺) xˣ.",
          display: r`y=x^x\Rightarrow \ln y=x\ln x=\frac{\ln x}{1/x}\overset{\frac{\infty}{\infty}}{=}\frac{1/x}{-1/x^2}=-x\to0`,
          answer: r`\ln y\to0\ \Rightarrow\ y\to e^0=1`
        }
      }
    ]
  });
})();
