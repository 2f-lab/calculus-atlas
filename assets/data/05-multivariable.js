/* Calculus Atlas — Part 5: Multivariable Differentiation, Multiple Integrals */
(() => {
  const r = String.raw;
  const chapters = (window.CALC_CHAPTERS = window.CALC_CHAPTERS || []);

  chapters.push({
    id: "multivariable-derivatives",
    title: "Multivariable Calculus: Partial Derivatives",
    intro: "With two or more inputs, “rate of change” depends on direction. Partial derivatives isolate one variable at a time, the gradient collects them all, and the second derivative test, Taylor expansion and Lagrange multipliers extend the ideas of Chapter 5 to surfaces.",
    formulas: [
      {
        name: "Limits and continuity of functions of two variables",
        tex: r`\lim_{(x,y)\to(a,b)}f(x,y)=L\iff \text{every path to }(a,b)\text{ gives }L;\qquad \text{one path with a different limit}\ \Rightarrow\ \text{DNE}`,
        description: "For a limit to exist, f(x, y) must approach the same value along every possible path. Testing lines y = mx is a quick way to show a limit does not exist; proving existence may use squeeze bounds or polar coordinates (r → 0 independently of θ).",
        example: {
          problem: "Does lim(x,y)→(0,0) xy/(x² + y²) exist?",
          display: r`y=0:\ \frac{xy}{x^2+y^2}=0;\qquad y=x:\ \frac{x^2}{2x^2}=\frac12`,
          answer: r`\text{No — different paths give different limits.}`
        }
      },
      {
        name: "Partial derivatives and Clairaut's theorem",
        tex: r`f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h},\qquad f_y(a,b)=\lim_{k\to0}\frac{f(a,b+k)-f(a,b)}{k};\qquad f_{xy}=f_{yx}\ \text{if both are continuous}`,
        description: "To find f_x, treat y as a constant and differentiate in x; to find f_y, treat x as a constant. Mixed partials commute for smooth functions, which Clairaut's theorem guarantees when the mixed partials are continuous near the point.",
        example: {
          problem: "For f(x, y) = x²y³ + e^(xy), find f_x and f_xy.",
          display: r`f_x=2xy^3+y e^{xy};\qquad f_{xy}=\frac{\partial}{\partial y}\left(2xy^3+y e^{xy}\right)=6xy^2+e^{xy}+xy e^{xy}`,
          answer: r`f_{xy}=6xy^2+(1+xy)e^{xy}`
        }
      },
      {
        name: "Tangent plane, linearization and total differential",
        tex: r`z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b);\qquad L(x,y)=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b);\qquad dz=f_x\,dx+f_y\,dy`,
        description: "The tangent plane is the graph of the best linear approximation to the surface near (a, b). The total differential dz estimates how f changes when x and y change by small amounts dx and dy; along the plane, Δf ≈ f_x Δx + f_y Δy.",
        example: {
          problem: "Find the tangent plane to z = x² + xy at (1, 2).",
          display: r`f(1,2)=3,\quad f_x=2x+y\Rightarrow f_x(1,2)=4,\quad f_y=x\Rightarrow f_y(1,2)=1;\qquad z=3+4(x-1)+1(y-2)`,
          answer: r`z=4x+y-3`
        }
      },
      {
        name: "The multivariable chain rule",
        tex: r`z=f(x,y),\ x=x(t),\ y=y(t):\quad \frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt};\qquad \frac{\partial z}{\partial u}=\frac{\partial f}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial f}{\partial y}\frac{\partial y}{\partial u}`,
        description: "Draw a tree diagram: each path from the output to the chosen input contributes a product of derivatives, and the contributions are added. The same pattern scales to any number of intermediate and independent variables.",
        example: {
          problem: "Let z = x²y + 3xy⁴, x = t², y = t³. Find dz/dt at t = 1.",
          display: r`\frac{dz}{dt}=(2xy+3y^4)(2t)+(x^2+12xy^3)(3t^2);\qquad \text{at }t=1:\ x=y=1`,
          answer: r`\left.\frac{dz}{dt}\right|_{t=1}=(5)(2)+(13)(3)=49`
        }
      },
      {
        name: "Directional derivatives and the gradient",
        tex: r`\nabla f=\left\langle f_x,f_y\right\rangle,\qquad D_{\mathbf u}f=\nabla f\cdot\mathbf u\quad(|\mathbf u|=1);\qquad \max D_{\mathbf u}f=|\nabla f|\ \text{in direction }\frac{\nabla f}{|\nabla f|}`,
        description: "The gradient points in the direction of steepest increase, and its length is the maximum rate of increase. The directional derivative in a unit direction u is the dot product of the gradient with u. At every point, ∇f is perpendicular to the level curve through that point.",
        example: {
          problem: "For f(x, y) = x² + 3y², find the directional derivative at (1, 2) in the direction of v = ⟨3, 4⟩, and the maximum rate of increase.",
          display: r`\nabla f=\langle2x,6y\rangle\Rightarrow\nabla f(1,2)=\langle2,12\rangle;\qquad \mathbf u=\frac{\langle3,4\rangle}{5};\qquad D_{\mathbf u}f=\langle2,12\rangle\cdot\left\langle\frac35,\frac45\right\rangle`,
          answer: r`D_{\mathbf u}f=\frac{54}{5},\qquad \max D_{\mathbf u}f=|\nabla f|=\sqrt{148}=2\sqrt{37}`
        }
      },
      {
        name: "Implicit differentiation and the implicit function theorem",
        tex: r`F(x,y)=0:\ \frac{dy}{dx}=-\frac{F_x}{F_y}\ (F_y\neq0);\qquad F(x,y,z)=0:\ \frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\quad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}\ (F_z\neq0)`,
        description: "When an equation defines y or z implicitly as a function of the other variables, differentiate F = 0 with respect to the independent variable and solve. The compact formula requires the partial derivative with respect to the dependent variable in the denominator to be nonzero.",
        example: {
          problem: "If x³ + y³ + z³ = 6xyz, find ∂z/∂x at (1, 1, 1).",
          display: r`F=x^3+y^3+z^3-6xyz;\quad F_x=3x^2-6yz=-3,\quad F_z=3z^2-6xy=-3\ \text{at }(1,1,1);\qquad \frac{\partial z}{\partial x}=-\frac{F_x}{F_z}`,
          answer: r`\frac{\partial z}{\partial x}=-1`
        }
      },
      {
        name: "Local extrema and the second derivative test",
        tex: r`f_x(a,b)=f_y(a,b)=0;\qquad D=f_{xx}(a,b)f_{yy}(a,b)-\left[f_{xy}(a,b)\right]^2;\qquad \begin{cases}D>0,\ f_{xx}>0 & \text{local minimum}\\ D>0,\ f_{xx}<0 & \text{local maximum}\\ D<0 & \text{saddle point}\\ D=0 & \text{inconclusive}\end{cases}`,
        description: "Critical points of a surface occur where the tangent plane is horizontal (or the gradient fails to exist). The discriminant D is the determinant of the Hessian matrix. If D > 0, the concavity f_xx tells whether the point is a bowl (minimum) or a cap (maximum); D < 0 means a saddle.",
        example: {
          problem: "Classify the critical points of f(x, y) = x³ − 3x + y².",
          display: r`\nabla f=\langle3x^2-3,2y\rangle=0\Rightarrow(\pm1,0);\qquad f_{xx}=6x,\quad f_{yy}=2,\quad f_{xy}=0\Rightarrow D=12x`,
          answer: r`(1,0):\ D=12>0,\ f_{xx}=6>0\ \text{local min};\qquad (-1,0):\ D=-12<0\ \text{saddle}.`
        }
      },
      {
        name: "Absolute extrema on a closed bounded region",
        tex: r`\text{Absolute extrema on closed bounded }R\text{ occur among: (1) interior critical points, (2) critical points on each boundary edge, (3) corners}`,
        description: "A continuous function on a closed bounded region attains both a maximum and a minimum. Find all interior critical points, then restrict f to each boundary curve (becoming a one-variable problem) and include the endpoints. Compare every candidate value.",
        example: {
          problem: "Find the absolute extrema of f(x, y) = x² − 2x + y² on the rectangle 0 ≤ x ≤ 2, −1 ≤ y ≤ 1.",
          display: r`f_x=2x-2=0,\ f_y=2y=0\Rightarrow(1,0):\ f=-1;\qquad \text{edges: }f\le 1\text{ on all four sides}`,
          answer: r`\text{Absolute minimum }-1\text{ at }(1,0);\quad \text{absolute maximum }1\text{ at }(0,\pm1),(2,\pm1).`
        }
      },
      {
        name: "Lagrange multipliers",
        tex: r`\text{Optimize }f(\mathbf x)\text{ subject to }g(\mathbf x)=c:\qquad \nabla f=\lambda\,\nabla g,\qquad g(\mathbf x)=c`,
        description: "At a constrained optimum, the level curve of f is tangent to the constraint curve, so their normals are parallel: ∇f = λ∇g. Solve this system together with the constraint, then compare all solutions. For two constraints, ∇f = λ∇g + μ∇h.",
        example: {
          problem: "Maximize f(x, y) = xy on the circle x² + y² = 8.",
          display: r`\langle y,x\rangle=\lambda\langle2x,2y\rangle\Rightarrow y=2\lambda x,\ x=2\lambda y\Rightarrow x^2=y^2;\qquad x^2+y^2=8\Rightarrow x=\pm2,\ y=\pm2`,
          answer: r`f_{\max}=4\quad\text{at }(2,2)\text{ and }(-2,-2)`
        }
      },
      {
        name: "Taylor expansion for two variables",
        tex: r`\begin{aligned}f(a+h,b+k)\approx f(a,b)&+f_x(a,b)h+f_y(a,b)k\\&+\frac12\left[f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\right]\end{aligned}`,
        description: "The first-order terms give the tangent plane; the quadratic terms add the curvature of the surface. This second-order Taylor polynomial is the basis of the second derivative test and of quadratic approximations in optimization and error analysis.",
        example: {
          problem: "Find the second-order Taylor polynomial of f(x, y) = eˣ ln(1 + y) at (0, 0).",
          display: r`f=0,\ f_x=\ln(1+y)=0,\ f_y=\frac{e^x}{1+y}=1;\quad f_{xx}=0,\ f_{xy}=\frac{e^x}{1+y}=1,\ f_{yy}=-\frac{e^x}{(1+y)^2}=-1`,
          answer: r`f(x,y)\approx y+xy-\frac12y^2`
        }
      },
      {
        name: "Jacobian and Hessian matrices",
        tex: r`J_f=\begin{pmatrix}f_x & f_y\\ g_x & g_y\end{pmatrix};\qquad H_f=\begin{pmatrix}f_{xx} & f_{xy}\\ f_{xy} & f_{yy}\end{pmatrix};\qquad \det H_f=f_{xx}f_{yy}-f_{xy}^2`,
        description: "The Jacobian matrix collects the first derivatives of a vector-valued map and controls local invertibility and change of variables. The Hessian matrix collects the second derivatives of a scalar function; its determinant is the discriminant D used to classify critical points.",
        example: {
          problem: "Find the Hessian matrix of f(x, y) = x²y + y³ at (1, 1) and its determinant.",
          display: r`f_x=2xy,\ f_y=x^2+3y^2;\quad f_{xx}=2y,\ f_{xy}=2x,\ f_{yy}=6y;\qquad H(1,1)=\begin{pmatrix}2&2\\2&6\end{pmatrix}`,
          answer: r`\det H(1,1)=12-4=8`
        }
      }
    ]
  });

  chapters.push({
    id: "multiple-integrals",
    title: "Multiple Integrals",
    intro: "Double and triple integrals add up values over areas and solids. Fubini's theorem turns them into iterated one-variable integrals, while polar, cylindrical, spherical and general changes of variables make awkward regions manageable.",
    formulas: [
      {
        name: "Double integrals over rectangles and Fubini's theorem",
        tex: r`\iint_R f(x,y)\,dA=\int_a^b\int_c^d f(x,y)\,dy\,dx=\int_c^d\int_a^b f(x,y)\,dx\,dy`,
        description: "Over a rectangular region, integrate with respect to one variable while holding the other fixed, then integrate the result with respect to the other. For continuous f the order does not matter. The integral gives signed volume between the surface and the rectangle.",
        example: {
          problem: "Evaluate ∬_R (x + 2y) dA over R = [0, 1] × [0, 2].",
          display: r`\int_0^1\int_0^2(x+2y)\,dy\,dx=\int_0^1\left[xy+y^2\right]_0^2dx=\int_0^1(2x+4)\,dx`,
          answer: r`\left[x^2+4x\right]_0^1=5`
        }
      },
      {
        name: "Double integrals over general regions",
        tex: r`\text{Type I: }\iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx;\qquad \text{Type II: }\int_c^d\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\,dy`,
        description: "Sketch the region first. For a Type I region the y-limits are functions of x (bottom and top curves); for Type II the x-limits are functions of y (left and right curves). Choose whichever description avoids splitting the region.",
        example: {
          problem: "Evaluate ∬_D x dA where D is bounded by y = x² and y = x.",
          display: r`\text{Intersections: }x^2=x\Rightarrow x=0,1;\qquad \int_0^1\int_{x^2}^{x}x\,dy\,dx=\int_0^1 x(x-x^2)\,dx=\int_0^1(x^2-x^3)\,dx`,
          answer: r`\frac13-\frac14=\frac1{12}`
        }
      },
      {
        name: "Changing the order of integration",
        tex: r`\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx=\int_c^d\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\,dy\qquad(\text{same region }D)`,
        description: "Rewriting the region by slicing in the other direction can turn an impossible antiderivative into an easy one. Sketch the region, read the new outer limits from the region's projection, and express the inner limits as functions of the new outer variable.",
        example: {
          problem: "Evaluate ∫₀¹ ∫_{√x}¹ e^(y³) dy dx by reversing the order.",
          display: r`\text{Region: }0\le x\le1,\ \sqrt x\le y\le1\iff 0\le y\le1,\ 0\le x\le y^2;\qquad \int_0^1\int_0^{y^2}e^{y^3}dx\,dy=\int_0^1 y^2e^{y^3}dy`,
          answer: r`\frac13\left(e^{y^3}\right)_0^1=\frac{e-1}{3}`
        }
      },
      {
        name: "Double integrals in polar coordinates",
        tex: r`\iint_D f(x,y)\,dA=\int_\alpha^\beta\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`,
        description: "Use polar coordinates when the region is circular, annular or bounded by polar curves, or when the integrand contains x² + y². The area element is r dr dθ; the factor r comes from the Jacobian of the polar transformation.",
        example: {
          problem: "Evaluate ∬_D (x² + y²) dA over the unit disk x² + y² ≤ 1.",
          display: r`x^2+y^2=r^2,\quad D:\ 0\le r\le1,\ 0\le\theta\le2\pi;\qquad \int_0^{2\pi}\int_0^1 r^2\cdot r\,dr\,d\theta=\int_0^{2\pi}\frac14\,d\theta`,
          answer: r`\frac{\pi}{2}`
        }
      },
      {
        name: "Triple integrals and Fubini's theorem",
        tex: r`\iiint_E f(x,y,z)\,dV=\int_a^b\int_{g_1(x)}^{g_2(x)}\int_{h_1(x,y)}^{h_2(x,y)}f(x,y,z)\,dz\,dy\,dx`,
        description: "A triple integral adds up a quantity throughout a solid. Integrate innermost variable first (usually z), with limits describing the top and bottom surfaces of the solid over its projection in the xy-plane. For a box, all limits are constants and integration can be done in any order.",
        example: {
          problem: "Evaluate ∭_B xyz dV over the unit cube B = [0, 1]³.",
          display: r`\int_0^1\int_0^1\int_0^1 xyz\,dz\,dy\,dx=\left(\int_0^1x\,dx\right)\left(\int_0^1y\,dy\right)\left(\int_0^1z\,dz\right)=\left(\frac12\right)^3`,
          answer: r`\frac18`
        }
      },
      {
        name: "Triple integrals in cylindrical coordinates",
        tex: r`x=r\cos\theta,\quad y=r\sin\theta,\quad z=z;\qquad dV=r\,dz\,dr\,d\theta;\qquad \iiint_E f\,dV=\int_\alpha^\beta\int_a^b\int_{z_1(r,\theta)}^{z_2(r,\theta)}f\,r\,dz\,dr\,d\theta`,
        description: "Cylindrical coordinates are polar coordinates in the xy-plane plus the unchanged z coordinate. Use them for solids with rotational symmetry about the z-axis, such as cylinders, cones, paraboloids and circular pipes.",
        example: {
          problem: "Evaluate ∭_E z dV over the solid cylinder r ≤ 2, 0 ≤ z ≤ 3.",
          display: r`\int_0^{2\pi}\int_0^2\int_0^3 z\,r\,dz\,dr\,d\theta=(2\pi)\left(\int_0^2 r\,dr\right)\left(\int_0^3 z\,dz\right)=(2\pi)(2)\left(\frac92\right)`,
          answer: r`18\pi`
        }
      },
      {
        name: "Triple integrals in spherical coordinates",
        tex: r`x=\rho\sin\varphi\cos\theta,\quad y=\rho\sin\varphi\sin\theta,\quad z=\rho\cos\varphi;\qquad dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta`,
        description: "ρ ≥ 0 is the distance from the origin, φ ∈ [0, π] is the polar angle from the positive z-axis, and θ is the usual azimuth. Use spherical coordinates for spheres, cones and balls; the volume element is ρ² sin φ dρ dφ dθ.",
        example: {
          problem: "Find the volume of a sphere of radius R using spherical coordinates.",
          display: r`V=\int_0^{2\pi}\int_0^\pi\int_0^R\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\left[-\cos\varphi\right]_0^\pi\cdot\frac{R^3}{3}=2\pi\cdot2\cdot\frac{R^3}{3}`,
          answer: r`V=\frac{4\pi R^3}{3}`
        }
      },
      {
        name: "Change of variables and the Jacobian",
        tex: r`\iint_D f(x,y)\,dA=\iint_S f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv,\qquad \frac{\partial(x,y)}{\partial(u,v)}=\det\begin{pmatrix}x_u & x_v\\ y_u & y_v\end{pmatrix}`,
        description: "A substitution in several variables stretches area (or volume) by the absolute value of the Jacobian determinant. Integrate over the simpler region S in (u, v)-space and multiply by |J|. For three variables, use the 3 × 3 Jacobian determinant.",
        example: {
          problem: "For x = u + v, y = u − v, find the Jacobian and the area of the image of [0, 1] × [0, 1].",
          display: r`J=\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2,\qquad |J|=2;\qquad \text{Area}=\iint_{[0,1]^2}2\,du\,dv`,
          answer: r`\text{Area}=2`
        }
      },
      {
        name: "Surface area",
        tex: r`S=\iint_D\sqrt{1+\left(f_x\right)^2+\left(f_y\right)^2}\,dA;\qquad S=\iint_D\left|\mathbf r_u\times\mathbf r_v\right|du\,dv`,
        description: "The first formula gives the area of the part of the surface z = f(x, y) lying above D; the integrand is the area scale factor for the graph. The second is the parametric version, using the cross product of the tangent vectors r_u and r_v.",
        example: {
          problem: "Find the area of the part of the plane z = 2x + 3y above the square 0 ≤ x ≤ 1, 0 ≤ y ≤ 1.",
          display: r`f_x=2,\quad f_y=3;\qquad S=\int_0^1\int_0^1\sqrt{1+2^2+3^2}\,dy\,dx=\sqrt{14}\cdot 1`,
          answer: r`S=\sqrt{14}`
        }
      },
      {
        name: "Mass, centroid and average value",
        tex: r`m=\iint_D\rho(x,y)\,dA,\qquad \bar x=\frac1m\iint_Dx\,\rho\,dA,\qquad \bar y=\frac1m\iint_Dy\,\rho\,dA;\qquad f_{\text{avg}}=\frac{1}{A(D)}\iint_Df\,dA`,
        description: "For a lamina with density ρ, the double integral of ρ is its mass, and the centroid coordinates weight x and y by density. For a solid, the same formulas use triple integrals. The average value of f over D is its integral divided by the area (or volume) of D.",
        example: {
          problem: "A triangular lamina with vertices (0, 0), (1, 0), (0, 1) has density ρ(x, y) = x + y. Find its mass and centroid.",
          display: r`m=\int_0^1\int_0^{1-x}(x+y)\,dy\,dx=\frac13;\qquad \bar x=\frac1m\int_0^1\int_0^{1-x}x(x+y)\,dy\,dx=3\cdot\frac18`,
          answer: r`m=\frac13,\qquad (\bar x,\bar y)=\left(\frac38,\frac38\right)`
        }
      },
      {
        name: "Moment of inertia and triple-integral applications",
        tex: r`I_z=\iiint_E(x^2+y^2)\rho\,dV,\qquad I_x=\iiint_E(y^2+z^2)\rho\,dV,\qquad I_y=\iiint_E(x^2+z^2)\rho\,dV`,
        description: "Moment of inertia measures resistance to rotation about an axis; each point's mass is weighted by the square of its distance from that axis. Triple integrals also give total mass (∭ρ dV), centre of mass (divide ∭xρ dV by m), and total charge from a charge density.",
        example: {
          problem: "Find the moment of inertia I_z of the unit cube [0, 1]³ with constant density ρ = 1 about the z-axis.",
          display: r`I_z=\int_0^1\int_0^1\int_0^1(x^2+y^2)\,dz\,dy\,dx=\int_0^1\int_0^1(x^2+y^2)\,dy\,dx=\frac13+\frac13`,
          answer: r`I_z=\frac23`
        }
      }
    ]
  });
})();
