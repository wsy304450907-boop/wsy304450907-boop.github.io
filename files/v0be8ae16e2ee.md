# Session 03 · Practical 7 — Probability Distributions

Completed Jupyter notebook: `Practical7_Probability_Distributions.ipynb`

Data files copied from the provided attachments:
- `wetdays.txt` — annual number of days with >5 mm rainfall, Reading 1968–2010
- `temps_0910.txt` — daily 9 am temperature (`Tdry`) and Tmax/Tmin, 2009–2010
- `allrains.txt` — daily rainfall totals, 1970 onward

Figures saved in `figures/` and embedded in the notebook:
`p7ex1_poisson.png`, `p7ex1_binomial_sample.png`, `p7ex1_binomial_explore.png`,
`p7ex2_wetdays.png`, `p7ex3_normal.png`, `p7ex3_gamma.png`,
`p7ex4_histogram.png`, `p7ex4_qqplot.png`,
`p7ex5_rain_histogram.png`, `p7ex5_wetdays.png`.

## Key answers

- **Ex 1:** Poisson mean = variance = mu; larger mu shifts right/widens. Binomial mean = np, variance = np(1-p); p controls centre and skew, larger n approaches a bell shape.
- **Ex 2:** 1968–2010 has 43 years, 11 leap years, 15,706 days. Total wet days = 1,873, so **p = 1873/15706 = 0.11925 (11.93%)**. Binomial model assumes fixed n=365, constant p, independent days. Observed annual wet days: mean 43.56, std 7.97; Binomial B(365, p): mean 43.53, std 6.19. Observed variance 63.46 vs Binomial 38.34 (ratio 1.66) -> overdispersed, so Binomial is only rough.
- **Ex 3:** Normal is symmetric, controlled by loc/mean and scale/std. Gamma is positive and right-skewed; SciPy `a = alpha`, `scale = 1/beta`; mean alpha/beta, variance alpha/beta^2.
- **Ex 4:** Tdry valid n=729, mean 10.24 °C, std 6.54 °C, skew -0.291, excess kurtosis -0.785. Normal fit is not great (flat/bimodal seasonal mixture, light tails on Q-Q plot). P(Tdry>15 °C) from fitted Normal = 0.2333 (23.33%); actual = 203/729 = 0.2785 (27.85%) — normal underestimates by 4.52 percentage points.
- **Extension:** allrains valid n=16,463 (4 NaN), zero days 8,747 (53.1%), mean 1.76 mm, std 3.93 mm, median 0, max 76.3 mm, skew 4.46. Strongly right-skewed with zero spike; looks like Gamma/exponential for positive rain amounts, and overall like a zero-inflated/Bernoulli-Gamma mixture. Wet-day fraction p = 1939/16463 = 0.11778 (11.78%). For annual wet days, B(365, p) and Normal N(np, np(1-p)) with mean 42.99, std 6.16 are almost identical (CLT: n=365 large, np(1-p)≈37.9), but both are narrower than observed data (overdispersion remains).
