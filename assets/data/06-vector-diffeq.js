/* Calculus Atlas — Part 6: Vector Calculus, Differential Equations, Bonus Topics */
(() => {
  const r = String.raw;
  const chapters = (window.CALC_CHAPTERS = window.CALC_CHAPTERS || []);

  chapters.push({
    id: "vector-calculus",
    title: "Vector Calculus: Fields, Flux & Theorems",
    intro: "Vector calculus packages differentiation and integration for fields in space. The big four theorems — Fundamental Theorem for line integrals, Green, Stokes and Divergence — all say the same thing: what happens inside a region is recorded on its boundary.",
    formulas: [
      {
        name: "Conservative vector fields and potential functions",
        tex: r`\mathbf F=\langle P,Q,R\rangle=\nabla f\iff P=f_x,\ Q=f_y,\ R=f_z;\qquad \text{on a simply connected domain: }\mathbf F\text{ conservative}\iff\nabla\times\mathbf F=\mathbf 0`,
        description: "A field is conservative when it is the gradient of a scalar potential f. On a simply connected domain (no holes), this is equivalent to curl F = 0, i.e. P_y = Q_x, P_z = R_x and Q_z = R_y. Integrate P with respect to x, then match the other components to determine the remaining terms of f.",
        example: {
          problem: "Show that F = ⟨2x + y, x + 3y²⟩ is conservative and find a potential f.",
          display: r`P_y=1=Q_x\ \Rightarrow\ \text{conservative};\qquad f=\int(2x+y)\,dx=x^2+xy+g(y);\qquad f_y=x+g'(y)=x+3y^2\Rightarrow g(y)=y^3`,
          answer: r`f(x,y)=x^2+xy+y^3+C`
        }
      },
      {
        name: "Line integrals of scalar functions",
        tex: r`\int_C f\,ds=\int_a^b f(\mathbf r(t))\left|\mathbf r'(t)\right|dt,\qquad \mathbf r(t)=\langle x(t),y(t),z(t)\rangle,\ a\le t\le b`,
        description: "This integral adds up a scalar quantity (mass density, temperature, charge) along a curve, weighted by arc length ds = |r′(t)| dt. The value does not depend on the orientation of C. For a piecewise-smooth curve, split the integral at each corner.",
        example: {
          problem: "Evaluate ∫_C (x + y) ds along the line segment from (0, 0) to (1, 1).",
          display: r`\mathbf r(t)=\langle t,t\rangle,\ 0\le t\le1;\qquad \mathbf r'(t)=\langle1,1\rangle,\ |\mathbf r'|=\sqrt2;\qquad \int_0^1(2t)\sqrt2\,dt`,
          answer: r`\sqrt2`
        }
      },
      {
        name: "Line integrals of vector fields and work",
        tex: r`\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_C P\,dx+Q\,dy+R\,dz`,
        description: "The line integral of a vector field along a curve measures the work done by the field moving a particle along C. Dot the field with the velocity vector and integrate; reversing the path reverses the sign. In differential form this is ∫P dx + Q dy + R dz.",
        example: {
          problem: "Evaluate ∫_C F·dr for F = ⟨x², xy⟩ along r(t) = ⟨t, t²⟩, 0 ≤ t ≤ 1.",
          display: r`\mathbf F(\mathbf r(t))=\langle t^2,t^3\rangle,\quad \mathbf r'(t)=\langle1,2t\rangle;\qquad \int_0^1(t^2+2t^4)\,dt=\frac13+\frac25`,
          answer: r`\frac{11}{15}`
        }
      },
      {
        name: "Fundamental Theorem for line integrals",
        tex: r`\int_C\nabla f\cdot d\mathbf r=f(\mathbf r(b))-f(\mathbf r(a));\qquad \oint_C\mathbf F\cdot d\mathbf r=0\ \text{for every closed loop if }\mathbf F=\nabla f`,
        description: "For a conservative field, the work depends only on the endpoints — not on the path. To evaluate the integral, find a potential f and subtract f(start) from f(end). Equivalently, a field is conservative exactly when its circulation around every closed loop is zero.",
        example: {
          problem: "If F = ∇(x²y), evaluate ∫_C F·dr from (0, 0) to (1, 2).",
          display: r`\int_C\nabla(x^2y)\cdot d\mathbf r=\left[x^2y\right]_{(0,0)}^{(1,2)}=(1)^2(2)-(0)^2(0)`,
          answer: r`2`
        }
      },
      {
        name: "Green's theorem",
        tex: r`\oint_C P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA,\qquad A=\frac12\oint_C\left(x\,dy-y\,dx\right)`,
        description: "For a positively oriented (counterclockwise) simple closed curve C bounding region D in the plane, a circulation integral around the boundary equals a double integral of the “curl” Q_x − P_y over the interior. The second formula recovers area as a line integral.",
        example: {
          problem: "Use Green's theorem to evaluate ∮_C (x² − y²) dx + 2xy dy, where C is the counterclockwise boundary of the unit square [0, 1]².",
          display: r`P=x^2-y^2,\ Q=2xy;\qquad Q_x-P_y=2y-(-2y)=4y;\qquad \oint_C=\int_0^1\int_0^1 4y\,dy\,dx=4\cdot\frac12`,
          answer: r`2`
        }
      },
      {
        name: "Curl and divergence",
        tex: r`\operatorname{curl}\mathbf F=\nabla\times\mathbf F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ P&Q&R\end{vmatrix},\qquad \operatorname{div}\mathbf F=\nabla\cdot\mathbf F=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}`,
        description: "Curl measures local rotation of a field; divergence measures outward source strength per unit volume. Two identities hold for smooth fields: curl(∇f) = 0 and div(curl F) = 0. A field with zero divergence is called incompressible; with zero curl, irrotational.",
        example: {
          problem: "For F = ⟨y, z, x⟩, find curl F and div F.",
          display: r`\nabla\times\mathbf F=\left\langle\frac{\partial x}{\partial y}-\frac{\partial z}{\partial z},\ \frac{\partial y}{\partial z}-\frac{\partial x}{\partial x},\ \frac{\partial z}{\partial x}-\frac{\partial y}{\partial y}\right\rangle=\langle0-1,\ 0-1,\ 0-1\rangle;\qquad \nabla\cdot\mathbf F=0+0+0`,
          answer: r`\operatorname{curl}\mathbf F=\langle-1,-1,-1\rangle,\qquad \operatorname{div}\mathbf F=0`
        }
      },
      {
        name: "Parametric surfaces and surface area",
        tex: r`S=\iint_D\left|\mathbf r_u\times\mathbf r_v\right|du\,dv,\qquad \mathbf r(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle`,
        description: "A parametric surface is swept out by a vector function of two parameters. The cross product r_u × r_v is normal to the surface and its magnitude is the local area scale factor. A graph z = f(x, y) is the special case r(x, y) = ⟨x, y, f(x, y)⟩, giving |r_x × r_y| = √(1 + f_x² + f_y²).",
        example: {
          problem: "Find the surface area of a sphere of radius R using r(φ, θ) = ⟨R sin φ cos θ, R sin φ sin θ, R cos φ⟩.",
          display: r`\left|\mathbf r_\varphi\times\mathbf r_\theta\right|=R^2\sin\varphi;\qquad S=\int_0^{2\pi}\int_0^\pi R^2\sin\varphi\,d\varphi\,d\theta=2\pi R^2\cdot 2`,
          answer: r`S=4\pi R^2`
        }
      },
      {
        name: "Surface integrals and flux",
        tex: r`\iint_S f\,dS=\iint_D f(\mathbf r(u,v))\left|\mathbf r_u\times\mathbf r_v\right|du\,dv;\qquad \iint_S\mathbf F\cdot d\mathbf S=\iint_D\mathbf F(\mathbf r(u,v))\cdot\left(\mathbf r_u\times\mathbf r_v\right)du\,dv`,
        description: "A surface integral of a scalar adds up a density over a curved sheet. The flux integral of a vector field measures how much of the field passes through the surface; choosing the normal n = (r_u × r_v)/|r_u × r_v| orients the surface, and reversing it flips the sign of the flux.",
        example: {
          problem: "Find the outward flux of F = ⟨0, 0, z⟩ through the sphere of radius R centred at the origin.",
          display: r`\mathbf F\cdot(\mathbf r_\varphi\times\mathbf r_\theta)=R^3\sin\varphi\cos^2\varphi;\qquad \iint_S\mathbf F\cdot d\mathbf S=\int_0^{2\pi}\int_0^\pi R^3\sin\varphi\cos^2\varphi\,d\varphi\,d\theta`,
          answer: r`\frac{4\pi R^3}{3}`
        }
      },
      {
        name: "Stokes' theorem",
        tex: r`\oint_C\mathbf F\cdot d\mathbf r=\iint_S\left(\nabla\times\mathbf F\right)\cdot d\mathbf S=\iint_S\left(\nabla\times\mathbf F\right)\cdot\mathbf n\,dS`,
        description: "Stokes' theorem equates the circulation of a field around the boundary curve C of an oriented surface S with the flux of its curl through S. The orientation of C and the normal n follow the right-hand rule. The surface can be any surface spanning C.",
        example: {
          problem: "Use Stokes' theorem to evaluate ∮_C F·dr for F = ⟨−y, x, 0⟩ around the unit circle in the xy-plane, counterclockwise, using the disk S it bounds.",
          display: r`\nabla\times\mathbf F=\langle0,0,2\rangle,\quad \mathbf n=\langle0,0,1\rangle;\qquad \iint_S 2\,dS=2\cdot\text{Area}(S)=2\pi(1)^2`,
          answer: r`2\pi`
        }
      },
      {
        name: "Divergence theorem (Gauss)",
        tex: r`\iiint_E\left(\nabla\cdot\mathbf F\right)dV=\iint_S\mathbf F\cdot\mathbf n\,dS`,
        description: "The total outward flux of a field through a closed surface S equals the integral of its divergence throughout the enclosed solid E. It converts hard surface integrals into easier volume integrals, and is the conservation law behind fluid flow, electromagnetism and heat.",
        example: {
          problem: "Use the divergence theorem to find the outward flux of F = ⟨x, y, z⟩ through the sphere of radius R.",
          display: r`\nabla\cdot\mathbf F=1+1+1=3;\qquad \iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_E3\,dV=3\left(\frac{4\pi R^3}{3}\right)`,
          answer: r`4\pi R^3`
        }
      }
    ]
  });

  chapters.push({
    id: "differential-equations",
    title: "Differential Equations",
    intro: "Differential equations describe how quantities change. Calculus supplies the two core tools — integration and power series — while the methods below solve the first- and second-order equations that appear most often in physics, engineering, biology and economics.",
    formulas: [
      {
        name: "Separable equations",
        tex: r`\frac{dy}{dx}=g(x)h(y)\ \Longrightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx+C\qquad(h(y)\neq0)`,
        description: "Separate all y-terms with dy and all x-terms with dx, then integrate both sides. Include the constant C on one side only, and check any constant solutions lost when dividing by h(y). Apply the initial condition to pin down C.",
        example: {
          problem: "Solve dy/dx = 3x²y with y(0) = 2.",
          display: r`\int\frac{dy}{y}=\int3x^2\,dx\Rightarrow\ln|y|=x^3+C;\qquad y(0)=2\Rightarrow C=\ln2`,
          answer: r`y=2e^{x^3}`
        }
      },
      {
        name: "First-order linear equations and integrating factors",
        tex: r`y'+P(x)y=Q(x);\qquad \mu(x)=e^{\int P(x)\,dx};\qquad \left(\mu y\right)'=\mu Q;\qquad y=\frac{1}{\mu}\left(\int\mu Q\,dx+C\right)`,
        description: "Write the equation in standard form y′ + P(x)y = Q(x). Multiply through by the integrating factor μ = e^(∫P dx); the left side collapses to the derivative (μy)′, so both sides can be integrated directly. This is the cleanest general method for first-order linear equations.",
        example: {
          problem: "Solve y′ + y = eˣ.",
          display: r`P=1\Rightarrow\mu=e^x;\qquad \left(e^xy\right)'=e^{2x};\qquad e^xy=\frac12e^{2x}+C`,
          answer: r`y=\frac12e^x+Ce^{-x}`
        }
      },
      {
        name: "Exact equations",
        tex: r`M(x,y)\,dx+N(x,y)\,dy=0\ \text{is exact if }\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x};\qquad \text{then }F(x,y)=C\text{ with }F_x=M,\ F_y=N`,
        description: "When the cross-partials match, there is a potential function F whose differential is M dx + N dy. Find F by integrating M with respect to x, then determine the “constant” g(y) from F_y = N. The solution curves are the level curves F(x, y) = C.",
        example: {
          problem: "Solve (2xy + 3x²) dx + (x² + 2y) dy = 0.",
          display: r`M_y=2x=N_x\ \Rightarrow\ \text{exact};\qquad F=\int(2xy+3x^2)\,dx=x^2y+x^3+g(y);\qquad F_y=x^2+g'(y)=x^2+2y\Rightarrow g(y)=y^2`,
          answer: r`x^2y+x^3+y^2=C`
        }
      },
      {
        name: "Bernoulli equation",
        tex: r`y'+P(x)y=Q(x)y^n\ (n\neq0,1);\qquad v=y^{1-n}\ \Rightarrow\ v'+(1-n)P(x)v=(1-n)Q(x)`,
        description: "A Bernoulli equation is nonlinear but becomes linear after the substitution v = y^(1−n). Divide the original equation by yⁿ, substitute, and solve the resulting first-order linear equation for v; then replace v by y^(1−n).",
        example: {
          problem: "Solve y′ + y = y².",
          display: r`n=2,\ v=y^{-1};\qquad -v'+v=1\Rightarrow v'-v=-1;\qquad \mu=e^{-x}:\ \left(ve^{-x}\right)'=-e^{-x}\Rightarrow v=1+Ce^x`,
          answer: r`y=\frac{1}{1+Ce^x}`
        }
      },
      {
        name: "Logistic growth",
        tex: r`\frac{dP}{dt}=kP\left(1-\frac PM\right),\qquad P(t)=\frac{M}{1+Ae^{-kt}},\qquad A=\frac{M-P_0}{P_0}\quad(k>0)`,
        description: "The logistic equation models growth limited by a carrying capacity M. Population starts near exponential growth and levels off at M as t → ∞, with an inflection at P = M/2. Setting P(0) = P₀ gives A = (M − P₀)/P₀.",
        example: {
          problem: "A population grows logistically with P₀ = 100, carrying capacity M = 1000 and k = 0.2. Find P(t) and the time to reach 500.",
          display: r`P(t)=\frac{1000}{1+9e^{-0.2t}};\qquad 500=\frac{1000}{1+9e^{-0.2t}}\Rightarrow 9e^{-0.2t}=1`,
          answer: r`t=\frac{\ln9}{0.2}\approx 10.99`
        }
      },
      {
        name: "Second-order homogeneous equations with constant coefficients",
        tex: r`ay''+by'+cy=0;\quad ar^2+br+c=0;\qquad \begin{cases}r_1\neq r_2\in\mathbb R: & y=C_1e^{r_1x}+C_2e^{r_2x}\\ r_1=r_2=r: & y=(C_1+C_2x)e^{rx}\\ r=\alpha\pm i\beta: & y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)\end{cases}`,
        description: "Substituting y = e^(rx) turns the ODE into the characteristic equation ar² + br + c = 0. Its discriminant decides which of the three solution forms applies. These two-parameter families are the general solutions; initial values y(0), y′(0) determine C₁ and C₂.",
        example: {
          problem: "Solve y″ − y′ − 6y = 0.",
          display: r`r^2-r-6=(r-3)(r+2)=0\ \Rightarrow\ r_1=3,\ r_2=-2`,
          answer: r`y=C_1e^{3x}+C_2e^{-2x}`
        }
      },
      {
        name: "Method of undetermined coefficients",
        tex: r`ay''+by'+cy=g(x):\qquad y=y_h+y_p;\qquad \begin{array}{c|c}\text{Term in }g(x) & \text{Trial for }y_p\\ \hline P_n(x) & A_nx^n+\cdots+A_0\\ e^{\alpha x} & Ae^{\alpha x}\\ \cos\beta x\text{ or }\sin\beta x & A\cos\beta x+B\sin\beta x\end{array}`,
        description: "Find the homogeneous solution y_h first, then guess y_p with the same shape as g(x), multiplying by x (or x²) if any term duplicates a term of y_h. For products like e^(αx)P_n(x), multiply the polynomial trial by e^(αx). Substitute y_p into the ODE and match coefficients.",
        example: {
          problem: "Solve y″ − 3y′ + 2y = e^(3x).",
          display: r`y_h=C_1e^x+C_2e^{2x};\qquad y_p=Ae^{3x}\Rightarrow(9-9+2)Ae^{3x}=e^{3x}\Rightarrow A=\frac12`,
          answer: r`y=C_1e^x+C_2e^{2x}+\frac12e^{3x}`
        }
      },
      {
        name: "Variation of parameters",
        tex: r`y''+p(x)y'+q(x)y=g(x):\quad W=y_1y_2'-y_1'y_2;\qquad y_p=-y_1\int\frac{y_2g}{W}\,dx+y_2\int\frac{y_1g}{W}\,dx`,
        description: "When g(x) is not the kind of term that undetermined coefficients can handle (tan x, sec x, ln x, …), start from the homogeneous solutions y₁, y₂ and let y_p = u₁y₁ + u₂y₂. Cramer's rule gives u₁′ = −y₂g/W and u₂′ = y₁g/W; integrate to recover y_p.",
        example: {
          problem: "Solve y″ + y = sec x on an interval where cos x > 0.",
          display: r`y_1=\cos x,\ y_2=\sin x,\ W=1;\qquad y_p=-\cos x\int\tan x\,dx+\sin x\int1\,dx`,
          answer: r`y=C_1\cos x+C_2\sin x+\cos x\ln(\cos x)+x\sin x`
        }
      },
      {
        name: "Cauchy–Euler equations",
        tex: r`ax^2y''+bxy'+cy=0,\quad x>0:\qquad y=x^m\ \Rightarrow\ am(m-1)+bm+c=0;\qquad x=e^t\ \text{reduces it to constant coefficients}`,
        description: "A Cauchy–Euler equation has matching powers of x multiplying each derivative. Trying y = x^m gives an indicial equation for m: distinct real roots give x^{m₁}, x^{m₂}; a repeated root gives x^m and x^m ln x; complex roots give x^α cos(β ln x) and x^α sin(β ln x).",
        example: {
          problem: "Solve x²y″ + xy′ − 4y = 0 for x > 0.",
          display: r`m(m-1)+m-4=m^2-4=0\ \Rightarrow\ m=\pm2`,
          answer: r`y=C_1x^2+C_2x^{-2}`
        }
      },
      {
        name: "Laplace transform and standard table",
        tex: r`\mathcal L\{f\}(s)=\int_0^\infty e^{-st}f(t)\,dt;\qquad \begin{array}{c|c}\text{Function} & \text{Transform}\\ \hline 1 & \frac1s\\ t^n & \frac{n!}{s^{n+1}}\\ e^{at} & \frac{1}{s-a}\\ \sin at & \frac{a}{s^2+a^2}\\ \cos at & \frac{s}{s^2+a^2}\end{array}`,
        description: "The Laplace transform converts a function of time t into a function of s, turning derivatives into multiplication by s and shifting initial values into algebra. Linearity and a short table of standard pairs handle most textbook problems; partial fractions prepare expressions for the inverse transform.",
        example: {
          problem: "Find L{3e^(2t) − 5 cos 4t}.",
          display: r`\mathcal L\left\{3e^{2t}\right\}=\frac{3}{s-2};\qquad \mathcal L\left\{5\cos4t\right\}=\frac{5s}{s^2+16}`,
          answer: r`F(s)=\frac{3}{s-2}-\frac{5s}{s^2+16}`
        }
      },
      {
        name: "Solving initial value problems with Laplace transforms",
        tex: r`\mathcal L\{y'\}=sY(s)-y(0),\quad \mathcal L\{y''\}=s^2Y(s)-sy(0)-y'(0);\qquad \mathcal L^{-1}\left\{\frac{1}{s-a}\right\}=e^{at}`,
        description: "Transform both sides of the ODE, substitute the initial conditions, and solve algebraically for Y(s). Decompose Y(s) into partial fractions and invert term by term using the table. Step functions and impulses use L{u(t−a)} = e^(−as)/s and L{δ(t−a)} = e^(−as).",
        example: {
          problem: "Solve y′ + y = 1, y(0) = 0 using Laplace transforms.",
          display: r`(sY-Y(0))+Y=\frac1s\Rightarrow Y(s)=\frac{1}{s(s+1)}=\frac1s-\frac1{s+1}`,
          answer: r`y(t)=1-e^{-t}`
        }
      },
      {
        name: "Power-series solutions of ODEs",
        tex: r`y=\sum_{n=0}^{\infty}a_n(x-x_0)^n\ \Rightarrow\ y'=\sum_{n=1}^{\infty}na_n(x-x_0)^{n-1},\quad y''=\sum_{n=2}^{\infty}n(n-1)a_n(x-x_0)^{n-2}`,
        description: "Near an ordinary point x₀ (where the coefficient of y″ does not vanish), the solution is a power series. Substitute the series into the ODE, shift indices so every term has the same power of (x − x₀), and set each coefficient to zero to obtain a recurrence for a_{n+2} in terms of earlier a's. a₀ and a₁ are the two free constants.",
        example: {
          problem: "Find the recurrence and first four nonzero terms for y″ + y = 0 about x₀ = 0.",
          display: r`\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n+\sum_{n=0}^{\infty}a_nx^n=0\ \Rightarrow\ a_{n+2}=-\frac{a_n}{(n+2)(n+1)}`,
          answer: r`y=a_0\left(1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots\right)+a_1\left(x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\right)`
        }
      }
    ]
  });

  chapters.push({
    id: "bonus",
    title: "Bonus: Fourier Series & Special Functions",
    intro: "These topics sit just beyond a standard calculus sequence but appear constantly in engineering, physics and applied mathematics. Think of them as a bridge from calculus to advanced analysis.",
    formulas: [
      {
        name: "Fourier series",
        tex: r`f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\right)\qquad(-L<x<L)`,
        description: "A periodic function (or a function on [−L, L] extended periodically) is represented as a sum of sines and cosines with frequencies nπ/L. At points where f is continuous the series equals f(x); at a jump, it converges to the average of the left- and right-hand limits.",
        example: {
          problem: "Find the Fourier series of f(x) = x on −π < x < π.",
          display: r`a_0=0,\quad a_n=0;\qquad b_n=\frac1\pi\int_{-\pi}^{\pi}x\sin(nx)\,dx=\frac{2(-1)^{n+1}}{n}`,
          answer: r`x\sim 2\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}\sin(nx)\qquad(-\pi<x<\pi)`
        }
      },
      {
        name: "Fourier coefficients",
        tex: r`a_0=\frac1L\int_{-L}^{L}f(x)\,dx,\qquad a_n=\frac1L\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,dx,\qquad b_n=\frac1L\int_{-L}^{L}f(x)\sin\frac{n\pi x}{L}\,dx`,
        description: "The coefficients measure how much of each cosine and sine wave is present in f. Even functions have b_n = 0 (cosine series only); odd functions have a_n = 0 (sine series only). On [0, L] you can choose either a sine or cosine half-range expansion.",
        example: {
          problem: "Find the Fourier coefficients of the square wave f(x) = 1 on (0, L) and f(x) = −1 on (−L, 0).",
          display: r`a_0=0,\quad a_n=\frac1L\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,dx=0;\qquad b_n=\frac1L\int_0^L2\sin\frac{n\pi x}{L}\,dx=\frac{2}{n\pi}\left(1-(-1)^n\right)`,
          answer: r`b_n=\frac{4}{n\pi}\ (n\text{ odd}),\quad 0\ (n\text{ even});\qquad f(x)\sim\frac4\pi\sum_{k=0}^{\infty}\frac{\sin\left(\frac{(2k+1)\pi x}{L}\right)}{2k+1}`
        }
      },
      {
        name: "Parseval's identity",
        tex: r`\frac1L\int_{-L}^{L}\left[f(x)\right]^2dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}\left(a_n^2+b_n^2\right)`,
        description: "Parseval's identity is the infinite-dimensional Pythagorean theorem: the energy of a signal computed in time equals the sum of the energies of its Fourier coefficients. It also produces striking closed forms for series such as ∑1/n² and ∑1/n⁴.",
        example: {
          problem: "Use f(x) = x on (−π, π), where b_n = 2(−1)ⁿ⁺¹/n, to evaluate ∑ 1/n².",
          display: r`\frac1\pi\int_{-\pi}^{\pi}x^2\,dx=\frac{2\pi^2}{3};\qquad \sum_{n=1}^{\infty}b_n^2=\sum_{n=1}^{\infty}\frac{4}{n^2};\qquad 4\sum_{n=1}^{\infty}\frac1{n^2}=\frac{2\pi^2}{3}`,
          answer: r`\sum_{n=1}^{\infty}\frac1{n^2}=\frac{\pi^2}{6}`
        }
      },
      {
        name: "Gamma function",
        tex: r`\Gamma(z)=\int_0^\infty t^{z-1}e^{-t}\,dt\ (z>0);\qquad \Gamma(z+1)=z\,\Gamma(z),\qquad \Gamma(n+1)=n!,\qquad \Gamma\!\left(\frac12\right)=\sqrt\pi`,
        description: "The gamma function extends the factorial to positive real (and, by analytic continuation, complex) arguments. Its recurrence Γ(z + 1) = zΓ(z) mirrors n! = n·(n − 1)!, and Γ(1/2) = √π is the key value behind the Gaussian integral.",
        example: {
          problem: "Evaluate Γ(5/2).",
          display: r`\Gamma\!\left(\frac52\right)=\frac32\,\Gamma\!\left(\frac32\right)=\frac32\cdot\frac12\,\Gamma\!\left(\frac12\right)=\frac34\sqrt\pi`,
          answer: r`\Gamma\!\left(\frac52\right)=\frac{3\sqrt\pi}{4}`
        }
      },
      {
        name: "Beta function",
        tex: r`B(x,y)=\int_0^1t^{x-1}(1-t)^{y-1}\,dt=\frac{\Gamma(x)\Gamma(y)}{\Gamma(x+y)}\qquad(x,y>0);\qquad B(m,n)=\frac{(m-1)!(n-1)!}{(m+n-1)!}`,
        description: "The beta function is a two-parameter integral related to the gamma function by B(x, y) = Γ(x)Γ(y)/Γ(x + y). It converts integrals of powers of t and (1 − t) — and, after substitution, many other algebraic integrals — into factorial or gamma-function arithmetic.",
        example: {
          problem: "Evaluate ∫₀¹ t(1 − t)² dt using the beta function.",
          display: r`B(2,3)=\frac{\Gamma(2)\Gamma(3)}{\Gamma(5)}=\frac{1!\cdot2!}{4!}=\frac{2}{24}`,
          answer: r`B(2,3)=\frac1{12}`
        }
      },
      {
        name: "Gaussian integral and error function",
        tex: r`\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi,\qquad \int_0^\infty e^{-ax^2}dx=\frac12\sqrt{\frac{\pi}{a}}\ (a>0);\qquad \operatorname{erf}(x)=\frac{2}{\sqrt\pi}\int_0^xe^{-t^2}dt,\qquad \lim_{x\to\infty}\operatorname{erf}(x)=1`,
        description: "The Gaussian e^(−x²) has no elementary antiderivative, yet its integral over the whole real line is exactly √π (usually proved by switching to polar coordinates in a double integral). The error function erf normalises this integral to run from 0 to 1; it is the cumulative distribution of the normal bell curve.",
        example: {
          problem: "Evaluate ∫₀^∞ e^(−4x²) dx.",
          display: r`a=4:\qquad \int_0^\infty e^{-4x^2}dx=\frac12\sqrt{\frac{\pi}{4}}=\frac12\cdot\frac{\sqrt\pi}{2}`,
          answer: r`\frac{\sqrt\pi}{4}`
        }
      }
    ]
  });
})();
