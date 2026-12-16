# MT2APNU Coursework Assignment 2 - Radiation Part
## Radiation Part (50 marks)

Date: 21 November 2026

## Questions

### Radiation Part

**1. Optical properties of a mixed layer  [12 marks]**

At a representative thermal-infrared wavelength of $\lambda = 10\ \mu\mathrm{m}$, a homogeneous atmospheric layer of thickness $z = 1.0\ \mathrm{km}$ contains water vapour, aerosol particles and cloud droplets. Their monochromatic optical properties are given in the table.

| Component | Property at lambda = 10 um | omega | g | Notes |
|---|---|---|---|---|
| Water vapour | $\rho = 10\ \mathrm{g\,m^{-3}}$; $k = 0.020\ \mathrm{m^2\,kg^{-1}}$ | 0 | 0 | absorption only |
| Aerosol | $\beta_{ext} = 0.20\ \mathrm{km^{-1}}$ | 0.90 | 0.80 | scattering + absorption |
| Cloud | $\beta_{ext} = 1.00\ \mathrm{km^{-1}}$ | 0.40 | 0.90 | scattering + absorption |

Calculate: a) the total extinction coefficient $\beta_{tot}$; b) the total single-scattering albedo $\omega_{tot}$; c) the total asymmetry factor $g_{tot}$.

**2. Rayleigh and Lorenz-Mie scattering  [6 marks]**

At a visible wavelength of $\lambda = 0.55\ \mu\mathrm{m}$, consider Rayleigh scattering by air molecules, scattering by a spherical aerosol particle of radius $r = 1.0\ \mu\mathrm{m}$, and scattering by a spherical cloud droplet of radius $r = 10\ \mu\mathrm{m}$.

a) Calculate the size parameter $x = 2\pi r/\lambda$ for the aerosol particle and the cloud droplet. State the appropriate scattering regime for each and briefly justify your answer. [3 marks]

b) For each of the three cases, state the expected sign and a reasonable approximate value or range of the asymmetry factor $g$. Briefly relate $g$ to the degree of forward scattering. No detailed Mie calculation is required. [3 marks]

**3. Beer-Lambert attenuation and single scattering  [16 marks]**

a) For a thin, purely scattering layer with optical depth $\tau = 0.05$, solar zenith cosine $\mu_0 = 0.50$, viewing cosine $\mu = 0.80$, $\omega = 1$ and phase-function value $P = 1.2$, write the first-order single-scattering expression for the upward intensity at the top of the layer. State the approximation used to simplify exponential attenuation when $\tau$ is very small. [5 marks]

b) Use your expression from part a) to estimate the top-of-atmosphere reflectivity $R = \pi I_{up}/(F_0\mu_0)$ for $F_0 = 1368\ \mathrm{W\,m^{-2}}$. Discuss one reason why the estimate would change when multiple scattering is included. [11 marks]

**4. Two-stream radiative transfer  [16 marks]**

a) In the two-stream discrete-ordinate approximation, use the quadrature directions $\mu = \pm 1/\text{√3}$. Write the two coupled equations for $I_{up}$ and $I_{down}$ for a phase function truncated after the first Legendre term, $P = 1+3g\cos\theta$. Explain how the choice of quadrature directions changes the numerical problem. [10 marks]

b) Compare the Eddington and two-stream discrete-ordinate approaches in a short table with three rows: representation of angular dependence, mathematical operation used to close or solve the equation, and one strength or limitation for climate-model applications. [6 marks]

## Section A: Answers of Questions including figures/tables

### Q1. Optical properties of the mixed layer

**a) Total extinction coefficient**

Water vapour is a pure absorber ($\omega = 0$), so its extinction is entirely absorption:

$$\beta_{ext} = \beta_{abs} = \rho k = (10\times10^{-3}\ \mathrm{kg\,m^{-3}})(0.020\ \mathrm{m^2\,kg^{-1}}) = 2.0\times10^{-4}\ \mathrm{m^{-1}} = 0.20\ \mathrm{km^{-1}}$$

For aerosol and cloud, the single-scattering albedo splits the extinction into scattering and absorption:

| Component | beta_ext (km-1) | beta_sca (km-1) | beta_abs (km-1) |
|---|---|---|---|
| Water vapour | 0.20 | 0.00 | 0.20 |
| Aerosol | 0.20 | 0.18 | 0.02 |
| Cloud | 1.00 | 0.40 | 0.60 |
| Total | 1.40 | 0.58 | 0.82 |

So the total extinction coefficient is

$$\beta_{tot} = 0.20 + 0.20 + 1.00 = 1.40\ \mathrm{km^{-1}}$$

**b) Total single-scattering albedo**

$$\omega_{tot} = \frac{\beta_{sca,tot}}{\beta_{tot}} = \frac{0.58}{1.40} = 0.414 \approx 0.41$$

About 41% is scattering and 59% is absorption, dominated by the water vapour and the cloud.

**c) Total asymmetry factor**

The asymmetry factor has to be weighted by the scattering coefficients. The $g = 0$ of water vapour only means it does not scatter; it does not forward-bias anything.

$$g_{tot} = \frac{\beta_{sca,aero}\,g_{aero} + \beta_{sca,cloud}\,g_{cloud}}{\beta_{sca,tot}}$$

$$g_{tot} = \frac{0.18\times0.80 + 0.40\times0.90}{0.58} = \frac{0.144 + 0.360}{0.58} = \frac{0.504}{0.58} = 0.869 \approx 0.87$$

**Answers**  $\beta_{tot} = 1.40\ \mathrm{km^{-1}}$, $\omega_{tot} = 0.41$, $g_{tot} = 0.87$.

### Q2. Rayleigh and Lorenz-Mie scattering

**a) Size parameters and scattering regimes**

$$x = \frac{2\pi r}{\lambda}$$

with $\lambda = 0.55\ \mu\mathrm{m}$.

| Scatterer | Radius | Size parameter x | Regime |
|---|---|---|---|
| Air molecule | about 0.15 nm | about $1.7\times10^{-3}$ | Rayleigh |
| Aerosol | 1.0 um | 11.4 | Mie |
| Cloud droplet | 10 um | 114 | Geometric optics |

The regimes are classified by the size parameter: $x \ll 1$ gives Rayleigh scattering, proportional to $\lambda^{-4}$ and symmetric; $x$ between 1 and about 100 gives Mie scattering, with angular structure and a forward peak; $x \gg 1$ gives geometric optics, described by diffraction and refraction-reflection.

The aerosol at $x = 11.4$ sits at the large end of the Mie range; the cloud droplet at $x = 114$ is far above 1 and belongs to geometric optics.

**b) Asymmetry factor**

| Case | Sign of g | Typical value | Comment |
|---|---|---|---|
| Air molecule (Rayleigh) | about zero, slightly negative | 0 to -0.03 | symmetric |
| Aerosol (x = 11.4) | positive | 0.5 to 0.8 | Mie, forward biased |
| Cloud droplet (x = 114) | positive | 0.85 to 0.90 | geometric optics |

$g > 0$ means forward scattering dominates and larger $g$ means more concentrated forward scattering; $g = 0$ is isotropic and $g < 0$ means backward dominated. For molecules $g$ is strictly slightly negative because the Rayleigh phase function $1+\cos^2\theta$ is a little stronger in the backward direction, but to order of magnitude it can be taken as zero.

### Q3. Beer-Lambert attenuation and single scattering

**a) First-order single-scattering expression**

Keeping only one scattering event and neglecting multiple scattering, the upward intensity at the top of the thin layer is

$$I_{up}(0,\mu) = \frac{F_0\mu_0}{\pi}\cdot\frac{\omega P(\Theta)}{4\pi}\cdot\frac{1}{\mu_0+\mu}\left[1-e^{-\tau\left(\frac{1}{\mu_0}+\frac{1}{\mu}\right)}\right]$$

In reflectivity form this is cleaner:

$$R = \frac{\pi I_{up}}{F_0\mu_0} = \frac{\omega P(\Theta)}{4(\mu_0+\mu)}\left[1-e^{-\tau\left(\frac{1}{\mu_0}+\frac{1}{\mu}\right)}\right]$$

where $\Theta$ is the angle between the incident and viewing directions.

For very small $\tau$, writing $y = \tau(1/\mu_0+1/\mu)$, the first-order expansion $1-e^{-y} \approx y$ gives the thin-layer single-scattering approximation

$$R \approx \frac{\omega P\tau}{4\mu_0\mu}$$

Physically, the light scatters once and is only weakly attenuated before and after, so $\tau$ acts as a simple multiplier.

**b) Numerical estimate and multiple scattering**

With $\mu_0 = 0.50$, $\mu = 0.80$, $\omega = 1$, $P = 1.2$ and $\tau = 0.05$:

$$\frac{1}{\mu_0}+\frac{1}{\mu} = 2.0+1.25 = 3.25$$

$$y = \tau\times3.25 = 0.1625,\qquad 1-e^{-0.1625} = 0.1499$$

$$R = \frac{1.2}{4\times1.3}\times0.1499 = 0.2308\times0.1499 = 0.0346$$

In intensity,

$$I_{up} = \frac{R F_0\mu_0}{\pi} = \frac{0.0346\times1368\times0.50}{\pi} \approx 7.5\ \mathrm{W\,m^{-2}\,sr^{-1}}$$

Checking against the thin-layer approximation,

$$R \approx \frac{1.2\times0.05}{4\times0.50\times0.80} = 0.0375$$

about 8% higher than the exact form, so at $\tau = 0.05$ the exponential cannot be ignored completely, although the two estimates are already of the same order.

**Multiple scattering.** $R$ would be a bit larger. Light already going up can be scattered again and part of it comes back upward, adding to the upward radiation. The bigger $\tau$ is and the closer $\omega$ is to 1, the more it matters. Here $\tau = 0.05$, so the double-scattering term is order $\tau^2$, a few percent, meaning the estimate above is slightly low. With surface reflection it would matter more.

### Q4. Two-stream radiative transfer

**a) The two coupled equations**

Take the quadrature direction $\mu_1 = 1/\text{√3} \approx 0.577$. Let $I^{+}$ be the upward and $I^{-}$ the downward intensity. Discretising $P = 1+3g\mu\mu'$ gives

$$\mu_1\frac{dI^{+}}{d\tau} = I^{+} - \frac{\omega}{2}\left[(1+3g\mu_1^2)I^{+} + (1-3g\mu_1^2)I^{-}\right]$$

$$-\mu_1\frac{dI^{-}}{d\tau} = I^{-} - \frac{\omega}{2}\left[(1-3g\mu_1^2)I^{+} + (1+3g\mu_1^2)I^{-}\right]$$

Since $\mu_1^2 = 1/3$, we have $3g\mu_1^2 = g$, and the equations reduce to

$$\mu_1\frac{dI^{+}}{d\tau} = I^{+} - \frac{\omega}{2}\left[(1+g)I^{+} + (1-g)I^{-}\right]$$

$$-\mu_1\frac{dI^{-}}{d\tau} = I^{-} - \frac{\omega}{2}\left[(1-g)I^{+} + (1+g)I^{-}\right]$$

With a direct solar beam there is an additional source term of the form $\omega F_0 e^{-\tau/\mu_0}P(\mu,-\mu_0)/4\pi$ on the right-hand side.

**How the choice of quadrature directions changes the numerical problem**

The original transfer equation is an integro-differential equation over the direction $\mu$, so a direct solution must represent a continuous angular distribution. The two-stream method replaces that integral by two quadrature nodes, turning the problem into two first-order ordinary differential equations. Choosing the Gauss-Legendre nodes $\pm1/\text{√3}$ makes the second moment exact, so the Legendre expansion closes exactly: two equations, two unknowns, a $2\times2$ linear system whose eigenvalues can be found analytically.

With other directions such as $\pm1$ or $\pm0.5$ the moments are biased, the coefficient of $g$ is no longer $g$, and the boundary conditions require further approximation; the system must then generally be solved numerically.

**b) Eddington versus two-stream discrete ordinate**

| Item | Eddington | Two-stream discrete ordinate |
|---|---|---|
| Angular dependence | $I(\tau,\mu) \approx I_0(\tau) + 3\mu I_1(\tau)$, linear in mu | only two directions $\pm\mu_1$, no explicit angular distribution |
| Closure and solution | integrate over mu to get flux and mean-intensity moment equations, close the set and solve | two directions give a $2\times2$ ODE system, solved with eigenvalues or a matrix exponential |
| Strength or limitation | simple and accurate for diffuse fields; coarse angular distribution, larger errors at low sun | cheap and stable, standard in climate models; low angular resolution, errors grow when g is large |

## Section B: Computer Code

> No computer code is required for the Radiation Part. All answers are analytical.
