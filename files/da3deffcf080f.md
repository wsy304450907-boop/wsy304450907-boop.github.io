# MT2APNU Coursework Assignment 2 - Radiation + Cloud Physics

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

### Cloud Physics Part

**1.** Explain why mixed-phase clouds (containing both liquid droplets and ice crystals) occur in the atmosphere, and the temperature range over which they are expected to occur. [5 marks]

**2.** Run the model with the default initial conditions. Paste the graphs into your work, and explain what is happening to each of the parameters plotted, and why, making reference to the physical processes covered in lectures, such as the Bergeron-Findeisen process. [13 marks]

**3.** Experiment with increasing and decreasing the ice crystal concentration (suggested range: 1 to 1000 per litre). What difference does it make to the results? Discuss how your results illustrate the theory of cloud seeding. [6 marks]

**4.** Experiment with modifying the initial saturation ratio. What effect does it have if this is increased to the highest realistic value you would expect in the atmosphere? [4 marks]

**5.** What happens to the ice water content and ice saturation ratio when you run the simulation for a sufficiently long time (e.g. 1 hour)? Why is that? [5 marks]

**6.** The model ignores the effects of latent heat release on the growth of the ice crystals and the droplets. How could the algorithm be modified to incorporate those effects? [3 marks]

**7.** The model assumes the ice crystals are spherical. Qualitatively, what effect do you expect this to have on the results? How could the model be modified to account for non-spherical crystal growth? [6 marks]

**8.** This simple model only represents growth by vapour deposition. Suggest how riming could be added as an additional process within the model. Qualitatively, what effect would you expect adding this process to have on the results? [8 marks]

## Section A: Answers of Questions including figures/tables

### Radiation Part

#### Q1. Optical properties of the mixed layer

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

#### Q2. Rayleigh and Lorenz-Mie scattering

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

#### Q3. Beer-Lambert attenuation and single scattering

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

#### Q4. Two-stream radiative transfer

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

### Cloud Physics Part

#### Q1. Why mixed-phase clouds occur

A mixed-phase cloud has liquid droplets and ice crystals at the same time. It is common in stratiform and convective clouds at middle and high latitudes and requires two conditions.

First, the temperature must lie between $0$ and about $-38\ ^\circ\mathrm{C}$, within which supercooled water can persist; without ice nuclei, freezing does not occur until about $-38\ ^\circ\mathrm{C}$. Second, ice nuclei are scarce: few natural particles initiate freezing above about $-10\ ^\circ\mathrm{C}$, so most of the water remains liquid and only a small fraction becomes ice.

Also, the saturation vapour pressure over ice is lower than over water at the same temperature, about 10% lower at $-10\ ^\circ\mathrm{C}$. Hence, when ice crystals are present the surrounding air is supersaturated with respect to ice and they can take up vapour from the droplets. This is what allows the two phases to coexist and to keep converting into one another.

The temperature range is $0$ to $-38\ ^\circ\mathrm{C}$, most frequently between $-10$ and $-25\ ^\circ\mathrm{C}$; below that the cloud is essentially all ice.

#### Q2. The default run

![Figure 1](figures/fig1_IWC_LWC.png)
Figure 1  LWC and IWC

![Figure 2](figures/fig2_S_Sice.png)
Figure 2  S and S_ice

![Figure 3](figures/fig3_r_ice.png)
Figure 3  Ice crystal radius

![Figure 4](figures/fig4_r_drop.png)
Figure 4  Droplet radius

With the default conditions ($T = -10\ ^\circ\mathrm{C}$, $S = 1.005$, $20\ \mathrm{L^{-1}}$ ice crystals, 60 min) the run has three stages.

During the first 0.25 min, $S = 1.005$, so the air is supersaturated with respect to water and the droplets grow slightly, with LWC rising from 0.42 to 0.43 $\mathrm{g\,m^{-3}}$. The crystals also grow, and faster in relative terms, because the supersaturation with respect to ice is larger and $S_{ice}$ is about 1.11.

From 0.25 to 40 min the crystals keep growing by deposition. Radius goes from $10$ to $179\ \mu\mathrm{m}$ and IWC from 0 to 0.43. The total vapour is limited, so the vapour consumed by the crystals is replaced by droplet evaporation; the droplets shrink from 10.2 to 1.9 $\mu\mathrm{m}$ and LWC falls from 0.43 to 0.003. During this period $S$ remains near 1.000 because the droplets respond quickly: a slight excess of vapour condenses, a deficit evaporates, which buffers $S$. $S_{ice}$ decreases slowly from 1.11 to 1.10.

At about 40 min the droplets have evaporated and the buffer is lost, so $S$ falls to 0.925, $S_{ice}$ from 1.10 to 1.02, and IWC keeps rising to 0.61 while the crystals reach $201\ \mu\mathrm{m}$.

This is the Bergeron-Findeisen process. Because the saturation vapour pressure over ice is lower, ice crystals are favoured in a supercooled cloud: they grow by deposition, the vapour they consume is replenished by droplet evaporation, and liquid water is continuously transferred to the ice phase. The process ends when the droplets are exhausted. The model results agree: LWC decreases monotonically, IWC increases monotonically, and the two curves cross at about 25 min.

#### Q3. Changing the ice crystal concentration

$N_{ice}$ was varied from $1$ to $1000\ \mathrm{L^{-1}}$ with all other parameters held fixed; results are given in Table 1 and Figures 5 and 6.

| N_ice (L-1) | IWC at 60 min (g m-3) | Droplets gone (min) | Ice radius at 60 min (um) |
|---|---|---|---|
| 1 | 0.040 | not gone | 220 |
| 5 | 0.199 | not gone | 220 |
| 20 | 0.608 | 40.3 | 201 |
| 100 | 0.657 | 13.9 | 121 |
| 500 | 0.658 | 4.9 | 71 |
| 1000 | 0.660 | 3.1 | 56 |

![Figure 5](figures/fig5_IWC_Nice.png)
Figure 5  IWC for different ice crystal concentrations

![Figure 6](figures/fig6_LWC_Nice.png)
Figure 6  LWC for different ice crystal concentrations

A larger number of crystals consumes vapour faster and the droplets evaporate earlier. Going from 20 to $1000\ \mathrm{L^{-1}}$ cuts the droplet lifetime from 40.3 to 3.1 min. The final IWC, however, is essentially unchanged at about 0.61-0.66 $\mathrm{g\,m^{-3}}$, because the amount of ice formed depends on the total water rather than on crystal number. With more crystals each one receives less water, so the radius decreases from $220$ to $56\ \mu\mathrm{m}$.

This corresponds to the idea of cloud seeding. AgI or dry ice just adds ice nuclei, so the supercooled water freezes sooner and the crystals start taking vapour earlier. In the model the liquid water disappears faster and the ice phase is established faster. In a real cloud the next step would be the crystals growing big enough to fall out.

Seeding too heavily, however, is not beneficial. At $1000\ \mathrm{L^{-1}}$ the crystals are only $56\ \mu\mathrm{m}$ across, far below the size required for precipitation; many small crystals are unfavourable for precipitation formation. An optimum dose therefore exists.

The 1 and $5\ \mathrm{L^{-1}}$ runs are different: the droplets never fully evaporate in 60 min and LWC stays around 0.43. With so few crystals the uptake of vapour is slow, the droplets maintain $S$ at about 1, and the crystals can only grow slowly at $S_{ice} \approx 1.105$. This explains why mixed-phase clouds can persist for a long time when ice nuclei are scarce.

#### Q4. Changing the initial saturation ratio

$S$ was set to $1.001$, $1.005$, $1.010$ and $1.020$; 1.02 is close to the upper limit expected in the atmosphere, where strongly convective clouds can reach 1-2%.

| Initial S | Peak LWC (g m-3) | IWC at 60 min (g m-3) | Ice radius at 60 min (um) |
|---|---|---|---|
| 1.001 | 0.421 | 0.601 | 200 |
| 1.005 | 0.430 | 0.608 | 201 |
| 1.010 | 0.442 | 0.618 | 202 |
| 1.020 | 0.466 | 0.636 | 204 |

![Figure 7](figures/fig7_LWC_S0.png)
Figure 7  LWC in the first 10 min for different initial S

Higher initial $S$ allows greater initial droplet growth, with the peak LWC rising from 0.42 to 0.47. Subsequently the liquid water is removed by the crystals in all cases. The droplet lifetime extends only from 39.7 to 42.4 min, IWC at 60 min rises from 0.60 to 0.64 and the ice radius from $200$ to $204\ \mu\mathrm{m}$.

Overall the change is small. The droplets hold $S$ near 1, so the extra supersaturation at the start is used up in a few minutes. What controls the run is mostly the crystal number and the total water; the initial $S$ only matters for the first few minutes.

#### Q5. Running long enough

The simulation was extended to 180 min.

![Figure 8](figures/fig8_long_run.png)
Figure 8  180-min run: IWC (top), S and S_ice (bottom)

At 90 min IWC is 0.652 and $S_{ice}$ 1.002, at 120 min they are 0.656 and 1.000, and after 150 min nothing changes any more. Final values are IWC 0.656 $\mathrm{g\,m^{-3}}$, $S_{ice}$ 1.000, $S$ 0.905, radius $206\ \mu\mathrm{m}$.

The reason is that once the droplets have evaporated the only sink for vapour is deposition onto the crystals, and the system is closed, with no external supply. Continued growth consumes vapour and lowers $S_{ice}$; when $S_{ice}$ reaches 1 (saturation over ice) deposition ceases and IWC stops increasing. The final 0.66 corresponds to the initial water content as vapour plus droplets.

#### Q6. Latent heat

The model does not include latent heat. The code defines $L$ and $K$, but the growth equation

$$\frac{dm}{dt} = 4\pi D\left(\rho_v - \rho_s\right)r$$

does not use them, so the heat released by freezing does not warm the particle and does not slow the growth.

A simple fix is to multiply $dm/dt$ by a factor:

$$f = \frac{1}{1 + \dfrac{L\,D\,e_s}{K\,R_v\,T^2}}$$

The factor is less than one because the latent heat released around the particle raises the local temperature, so the actual supersaturation is below the ambient value and growth is slowed.

A more complete fix is to let the temperature change: compute $dm$ from the current temperature, use the latent heat to update $T$, then recompute $e_s$ and the next $dm$.

The two phases need different latent heats, condensation for droplets and deposition for crystals.

#### Q7. Non-spherical crystals

The model treats a crystal as a solid sphere with density $917\ \mathrm{kg\,m^{-3}}$. Real crystals are dendritic, plate-like or columnar, much lower density (dendrites are usually 100-300 $\mathrm{kg\,m^{-3}}$), and both shape and density change with size.

Three effects are expected. For the same radius a real crystal has much less mass, so the model overestimates IWC. To reach the same mass a real crystal needs to be bigger or take longer. Growth also changes, because deposition is proportional to the capacitance $C$, and a dendrite has a larger $C$ than a sphere of the same volume, so it grows faster but is lighter.

To modify it, use an empirical relation

$$m = a\,D^{b}$$

instead of the sphere volume, replace $r$ with $C$, and let the density change with size.

#### Q8. Adding riming

The present model includes only vapour deposition. Adding riming requires three components.

First a fall speed, give the crystal a $v_t(r)$, for example $v_t = a\,r^{b}$ or Stokes law. Second a collection term:

$$dm_{rim} = E\,\pi r^{2}\,v_t\,\mathrm{LWC}\,dt$$

with $E$ the collection efficiency, roughly 0.5-1 for crystals above a few tens of micrometres. Third, mass conservation and latent heat: the collected liquid comes out of LWC and goes into the crystal mass, and freezing releases heat.

The effect is that riming is much faster than deposition, especially when LWC is large. The crystals grow quickly, LWC falls faster, the droplets disappear earlier and IWC ends higher, because the droplet mass goes straight into ice instead of going through evaporation and re-deposition. Bigger crystals mean more chance of graupel or snow, so stronger precipitation.

## Section B: Computer Code

### Radiation Part

> No computer code is required for the Radiation Part. All answers are analytical.

### Cloud Physics Part

#### Q1-Q5

No code required. These questions use the supplied browser model as it is; the answer is the model output plus the physical interpretation.

#### Q6. Latent heat correction

~~~python
import math

def growth_rate(rho_v, rho_s, r, T, p, L):
    # diffusion coefficient D (m2/s), T in kelvin
    D = 2.11e-5 * (T / 273.15)**1.94 * (1013.25 / p)
    # thermal conductivity K (J m-1 s-1 K-1)
    K = 4.1868e-3 * (5.69 + 0.017 * (T - 273.15))
    # saturation vapour pressure (Pa)
    es = 2.53e11 * math.exp(-5420.0 / T)
    Rv = 461.0
    # latent heat correction factor, <= 1
    f = 1.0 / (1.0 + (L * D * es) / (K * Rv * T * T))
    # corrected mass growth rate (kg/s)
    return 4.0 * math.pi * D * (rho_v - rho_s) * r * f
~~~

Call it twice per step: $L = 2.5\times10^{6}$ for droplets and $L = 2.834\times10^{6}$ for crystals, with $\rho_s$ the liquid and ice saturation density respectively.

#### Q7. Non-spherical crystal growth

~~~python
def mass_from_size(D_size):
    # empirical mass-size relation m = a * D^b, D_size is the maximum dimension (m)
    a, b = 0.002, 2.0
    return a * D_size**b

def capacitance(r):
    # dendritic crystals have about 1.5-2 times the capacitance of the equivalent sphere
    return 1.8 * r

def growth_nonspherical(rho_v, rho_s, r, T, p):
    D = 2.11e-5 * (T / 273.15)**1.94 * (1013.25 / p)
    C = capacitance(r)
    # use capacitance instead of radius
    return 4.0 * math.pi * D * (rho_v - rho_s) * C
~~~

#### Q8. Riming

~~~python
def riming_rate(r, LWC, E=0.8):
    # empirical fall speed (m/s)
    vt = 3.0 * r**0.5
    # liquid water collected per crystal per second (kg/s)
    return E * math.pi * r * r * vt * LWC

# inside the time loop:
# dm_rim = riming_rate(r_ice, LWC) * dt
# m_ice += dm_rim
# LWC   -= N_ice * dm_rim        # one share per crystal, N_ice shares in total
# freezing releases L_fusion * dm_rim, handled as in Q6
~~~
