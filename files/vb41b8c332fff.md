# Dew point in Nanjing: how well does the model perform?

## Introduction

This report compares the daily observed (obs) and modelled (model) dew-point temperature for Nanjing in 2023 (DewPointTemperature.csv, 365 days). Dew point measures the moisture content of the air directly, so the comparison asks how well the model captures the seasonal cycle, the day-to-day changes, and the very moist days that matter to an event planner. Seasons follow the task definitions: DJF (December, January, February), MAM (March-May), JJA (June-August) and SON (September-November). All dew points are in °C.

Two data issues are noted at the start. The model value on 21 April is missing, so every result that uses the model is based on the 364 days with both values present (JJA is complete, n = 92). The observed value on 4 December is 26.17 °C, while the model gives 2.74 °C and the adjacent days are 3.39 °C (3 Dec) and −0.94 °C (5 Dec). This is most likely a recording error. It is kept in the main results so that the analysis follows the data file, and its effect is noted where it matters. Intermediate calculations use unrounded values; displayed numbers are rounded.

## 1. Seasonal moisture and model bias

Table 1 gives the mean, standard deviation, median and quartiles of both series for the full year, DJF and JJA. Eq. (1) and Eq. (2) are the sample mean and standard deviation used. All values are in °C.

@EQB 1
@EQB 2

**Table 1** Summary statistics of observed and modelled dew point (°C).

| Period | Series | Mean | SD | Median | Q1 | Q3 |
|---|---|---|---|---|---|---|
| Full year (n = 364) | Observed | 11.28 | 9.79 | 11.67 | 3.57 | 20.35 |
| Full year (n = 364) | Model | 11.86 | 9.87 | 12.28 | 4.02 | 20.75 |
| DJF (n = 90) | Observed | −0.98 | 5.45 | −0.67 | −3.64 | 1.85 |
| DJF (n = 90) | Model | −0.91 | 4.42 | −0.24 | −3.25 | 2.09 |
| JJA (n = 92) | Observed | 23.00 | 2.51 | 23.56 | 21.99 | 24.78 |
| JJA (n = 92) | Model | 23.87 | 2.25 | 24.62 | 22.80 | 25.41 |

The model is slightly too moist (model minus observed mean) in all three periods: +0.58 °C for the year, +0.08 °C in DJF and +0.87 °C in JJA. The summer bias is the largest. It is visible in two features of the summer distribution: the median is 24.62 °C in the model against 23.56 °C observed, and the lower quartile is higher as well (22.80 °C against 21.99 °C). In DJF the means are almost equal, but the model is less spread out (SD 4.42 °C against 5.45 °C); this difference comes mainly from the suspected 4 December value. Without that day the observed DJF mean is −1.29 °C and the SD 4.64 °C, giving a bias of +0.34 °C, so the winter conclusion does not change but the apparent agreement in Table 1 is slightly flattering.

![figures/fig_q1_series.png|11.5](figures/fig_q1_series.png)
Figure 1. Daily dew point in DJF (a, ordered Dec-Jan-Feb) and JJA (b). Blue: observed; red: model.

![figures/fig_q1_box.png|12.0](figures/fig_q1_box.png)
Figure 2. Box plots of observed and modelled dew point in DJF and JJA. The dotted line is the 22 °C muggy-day threshold.

![figures/fig_q1_hist.png|13.0](figures/fig_q1_hist.png)
Figure 3. Histograms (density) of observed and modelled dew point in DJF and JJA.

Figures 1-3 compare the two series in the two seasons. In the JJA time series (Fig. 1b) the model curve lies above the observed curve on most days, which matches the positive bias in Table 1; the two curves move together, which already suggests a high correlation. In the DJF panel the curves almost coincide, apart from the spike on 4 December. The box plots (Fig. 2) show the same contrast through the median and the box height: the JJA model box sits higher and is slightly narrower, matching the larger median and smaller interquartile range in Table 1, while the DJF boxes overlap strongly. The histograms (Fig. 3) show the rightward shift of the JJA distribution and the isolated bin near 26 °C in the DJF observations, which is the 4 December value.

A possible meteorological reason for the seasonal difference is the summer monsoon. In JJA, Nanjing is supplied with moist air from the warm seas to the south and east; small errors in the low-level moisture transport, surface evaporation or boundary-layer mixing in the model can make the summer air too moist. In winter the air is dry and controlled by cold continental air, the absolute moisture is small, and the bias is smaller.

## 2. Tracking changes in dew point

Eq. (3) defines the covariance, Eq. (4) the Pearson correlation coefficient, and Eq. (5) the root-mean-square error (RMSE). Here x is the model dew point (written ŷ in Eq. (5)) and y is the observed dew point, n is the number of paired days, and s is the sample standard deviation. The results are listed in Table 2.

@EQB 3
@EQB 4
@EQB 5

**Table 2** Correlation and error statistics for the full year and JJA (°C and °C²).

| Period | n | Covariance (°C²) | s_obs (°C) | s_model (°C) | r | RMSE (°C) |
|---|---|---|---|---|---|---|
| Full year | 364 | 95.54 | 9.79 | 9.87 | 0.989 | 1.57 |
| JJA | 92 | 5.43 | 2.51 | 2.25 | 0.962 | 1.12 |

Worked values: for the full year the cross-product sum is 34681.8 °C², so the covariance is 34681.8/363 = 95.54 °C². The sums of squares about the mean are 34795.8 °C² for observed and 35337.3 °C² for model, giving s_obs = √(34795.8/363) = 9.79 °C and s_model = √(35337.3/363) = 9.87 °C. Then r = 95.54/(9.79 × 9.87) = 0.989 and RMSE = √(892.2/364) = 1.57 °C. For JJA, r = 5.43/(2.51 × 2.25) = 0.962 and RMSE = 1.12 °C. Removing the suspect 4 December observation lowers the annual RMSE to 0.97 °C and raises r to 0.997.

The annual cycle affects the correlation strongly. Over the year both series follow the same large seasonal swing, from about −1 °C in DJF to 23 °C in JJA, so the total variance is dominated by the seasonal cycle and r is inflated. Within JJA the seasonal cycle is largely removed and only day-to-day variability remains, so r falls to 0.962. The full-year value therefore mainly says that the model gets the seasons right; the summer value is a fairer measure of how well it tracks moisture changes from day to day.

Using both summer scores: r = 0.962, so r² = 0.926, which means about 93% of the day-to-day variance in summer dew point is accounted for; the model follows the pattern of moist and dry spells closely. The RMSE of 1.12 °C is the typical error magnitude, about 45% of the observed summer standard deviation (2.51 °C). The model tracks changes well but still makes errors of roughly one degree on a typical summer day.

## 3. Estimating observed dew point from the model

The ordinary least-squares line has the model dew point x on the horizontal axis and the observed dew point y on the vertical axis. Eq. (6) and Eq. (7) are the slope and intercept, and Eq. (8) is the coefficient of determination R². S_xy is the sum of cross-products and S_xx the sum of squares of x; the sums and fitted values are given in Table 3.

@EQB 6
@EQB 7
@EQB 8

**Table 3** OLS regression of observed on modelled dew point.

| Period | n | x̄ | ȳ | S_xx | S_xy | Slope b | Intercept a | R² |
|---|---|---|---|---|---|---|---|---|
| Full year | 364 | 11.86 | 11.28 | 35337.3 | 34681.8 | 0.981 | −0.361 | 0.978 |
| JJA | 92 | 23.87 | 23.00 | 461.02 | 494.35 | 1.072 | −2.599 | 0.926 |

The fitted lines are: full year obs = −0.361 + 0.981 model; JJA obs = −2.599 + 1.072 model. For the full year b = 34681.8/35337.3 = 0.9814 and a = 11.2789 − 0.98145 × 11.8596 = −0.3608; for JJA b = 494.35/461.02 = 1.0723 and a = 22.9988 − 1.07231 × 23.8712 = −2.5986. Both lines are drawn on the scatter plots in Fig. 4.

For the full year the slope is very close to 1 and R² = 0.978, so the fit is close to the 1:1 line and the scatter is small. This does not mean the model is unbiased: its mean is still 0.58 °C too high (Q1). In summer the slope rises to 1.072, the intercept becomes −2.60 and R² falls to 0.926. The slope equals r × s_obs/s_model = 0.962 × 2.51/2.25 = 1.072: because the model varies less than the observations in summer (SD 2.25 against 2.51 °C), the line has to be steeper than 1 to map model values onto observed values. For a forecaster this means that raw summer model dew points are compressed: the model is too moist on average but understates the contrast between dry and moist days. The lower R² also means more of the observed variance is unexplained (7.4% against 2.2% for the year). The residual standard error of the JJA regression is 0.68 °C (the raw model values have RMSE 1.12 °C), so the model value on its own should not be read as an exact observation at the site.

![figures/fig_q3_pair.png|14.5](figures/fig_q3_pair.png)
Figure 4. Observed vs modelled dew point with the OLS line: (a) full year; (b) JJA. The dashed line is 1:1.

## 4. Identifying muggy days

A muggy day is defined as a daily dew point of at least 22 °C, and the same threshold is applied to observations and model. Table 4 gives the 2 × 2 contingency tables for JJA and the full year. H = hits, M = misses, F = false alarms, CN = correct negatives. Eq. (9)-(12) define accuracy, the critical success index (CSI), the hit rate and the false alarm ratio (FAR).

@EQB 9
@EQB 10
@EQB 11
@EQB 12

**Table 4** Contingency tables for dew point ≥ 22 °C.

| Period | | Model ≥ 22 °C | Model < 22 °C | Total |
|---|---|---|---|---|
| JJA | Observed ≥ 22 °C | H = 68 | M = 1 | 69 |
| JJA | Observed < 22 °C | F = 4 | CN = 19 | 23 |
| JJA | Total | 72 | 20 | 92 |
| Full year | Observed ≥ 22 °C | H = 69 | M = 2 | 71 |
| Full year | Observed < 22 °C | F = 5 | CN = 288 | 293 |
| Full year | Total | 74 | 290 | 364 |

JJA (n = 92): accuracy = (68 + 19)/92 = 0.946; CSI = 68/(68 + 1 + 4) = 0.932; hit rate = 68/69 = 0.986; FAR = 4/72 = 0.056. Of the 92 summer days, 69 were observed muggy and the model warned on 72.

Full year (n = 364): accuracy = (69 + 288)/364 = 0.981; CSI = 69/(69 + 2 + 5) = 0.908; hit rate = 69/71 = 0.972; FAR = 5/74 = 0.068. The 4 December observation is one of the two annual misses.

Accuracy is dominated by the most common category. In the full year only 71 of 364 days (19.5%) were muggy, so a forecast that never warns would already be right on 80.5% of days; the model's 98% accuracy mostly reflects the many correct negatives. In JJA 75% of days were muggy, so the same accuracy is built mostly from hits. CSI ignores correct negatives and is therefore not inflated by the many non-muggy days; it is the score to emphasise for this decision. It stays high in both periods (0.932 in summer, 0.908 for the year), showing that the model identifies muggy days well in both. CSI is still affected by how common muggy days are (see Q5), but the model performs strongly either way. Accuracy alone would overstate skill on the many non-muggy days.

For the planner, the JJA hit rate of 98.6% means that 68 of the 69 observed muggy days were detected; the FAR of 5.6% means that 4 of the 72 warnings were false alarms, about one in eighteen. Over the full year the hit rate is 97.2% and the FAR 6.8%. These figures apply to dew point only; dew point by itself does not establish heat stress.

## 5. Does the model improve on a simple forecast?

The reference forecast assumes that forecasts and observations are independent but keeps their marginal frequencies from Table 4. With p_o = P(observed ≥ 22 °C), p_m = P(model ≥ 22 °C) and total n, the expected count in cell (i, j) is Eq. (13), where p_i and q_j are the marginal probabilities of the row and column. The generic skill score is Eq. (14), with S_model and S_ref the score of the model and of the reference forecast: 0 means no improvement over the reference and 1 is a perfect forecast. The reference tables and skill scores are given in Table 5.

@EQB 13
@EQB 14

**Table 5** Reference contingency tables and skill scores.

| Period | n | p_o | p_m | H_ref | M_ref | F_ref | CN_ref | Acc_ref | CSI_ref | SS_acc | SS_CSI |
|---|---|---|---|---|---|---|---|---|---|---|---|
| JJA | 92 | 0.7500 | 0.7826 | 54.0 | 15.0 | 18.0 | 5.0 | 0.641 | 0.621 | 0.848 | 0.819 |
| Full year | 364 | 0.1951 | 0.2033 | 14.43 | 56.57 | 59.57 | 233.43 | 0.681 | 0.111 | 0.940 | 0.896 |

Derivation for JJA: p_o = 69/92 = 0.7500 and p_m = 72/92 = 0.7826. Then H_ref = 92 × 0.7500 × 0.7826 = 54.0, M_ref = 92 × 0.7500 × 0.2174 = 15.0, F_ref = 92 × 0.2500 × 0.7826 = 18.0 and CN_ref = 92 × 0.2500 × 0.2174 = 5.0. They give Acc_ref = (54.0 + 5.0)/92 = 0.6413 and CSI_ref = 54.0/(54.0 + 15.0 + 18.0) = 0.6207. Hence SS(accuracy) = (0.9457 − 0.6413)/(1 − 0.6413) = 0.848 and SS(CSI) = (0.9315 − 0.6207)/(1 − 0.6207) = 0.819.

Derivation for the full year: p_o = 71/364 = 0.1951 and p_m = 74/364 = 0.2033. Then H_ref = 14.43, M_ref = 56.57, F_ref = 59.57 and CN_ref = 233.43. This gives Acc_ref = (14.43 + 233.43)/364 = 0.6810 and CSI_ref = 14.43/(14.43 + 56.57 + 59.57) = 0.1106. Hence SS(accuracy) = (0.9808 − 0.6810)/(1 − 0.6810) = 0.940 and SS(CSI) = (0.9079 − 0.1106)/(1 − 0.1106) = 0.896.

All four skill scores are well above zero (0.82 to 0.94), so the model performs much better than an independent forecast that only keeps the marginal frequencies; it is not merely reproducing the frequency of muggy days. The two scores behave differently between the seasons. For CSI the skill is lower in JJA because muggy days are common (75%) and the independent reference already reaches CSI_ref = 0.62 (against 0.11 over the year), leaving less room for improvement. For accuracy the JJA reference is actually slightly lower (0.64 against 0.68 for the year), so the lower skill comes from the larger denominator 1 − Acc_ref and from the slightly lower accuracy of the model itself (0.946 against 0.981); the absolute accuracy gain is about the same in both cases (0.30). Part of the full-year skill also comes from the seasonal cycle, which tells the model that summer is far more likely to be muggy than winter; that is a real advantage at the annual scale but it is not the same as skill on individual summer days.

## 6. How common are very moist or dry days?

Separate normal distributions are fitted to the observed JJA and DJF dew points using each season's own sample mean μ and standard deviation σ. The standardised variable is Eq. (15); the two required probabilities are Eq. (16) for JJA and Eq. (17) for DJF, where Φ is the standard normal cumulative distribution function. The fitted parameters and probabilities are given in Table 6.

@EQB 15
@EQB 16
@EQB 17

**Table 6** Normal fits and threshold probabilities.

| Season | n | Mean (°C) | SD (°C) | Threshold | z | Probability | Expected days | Observed days |
|---|---|---|---|---|---|---|---|---|
| JJA | 92 | 23.00 | 2.51 | > 25 °C | 0.798 | 0.212 | 19.5 | 15 |
| DJF | 90 | −0.98 | 5.45 | < 0 °C | 0.181 | 0.572 | 51.5 | 48 |

For JJA, z = (25 − 23.00)/2.51 = 0.798 and P(X > 25) = 1 − Φ(0.798) = 0.212, or 21.2%; this is about 19.5 days out of 92, while 15 days (16.3%) were actually observed above 25 °C. Three further days have an observed dew point of exactly 25.0 °C and are not counted here; with a threshold of ≥ 25 °C the count would be 18 days (19.6%). For DJF, z = (0 − (−0.98))/5.45 = 0.181 and P(X < 0) = Φ(0.181) = 0.572, or 57.2%; that is about 51.5 days out of 90, and 48 days (53.3%) were observed below 0 °C.

![figures/fig_q6_qq_pair.png|14.5](figures/fig_q6_qq_pair.png)
Figure 5. Normal Q–Q plots of observed JJA (a) and DJF (b) dew point. Dashed line: the fitted normal distribution.

The Q–Q plots (Fig. 5) show where the normal model fits. In JJA the middle of the distribution follows the line well, but the upper tail falls below it: the highest observed values (25.8 to 26.8 °C) are below the theoretical quantiles (27.2 to 29.4 °C) and the sample has skewness −1.28. The lower tail also drops below the line (minimum 14.7 °C against 16.6 °C). The summer normal fit therefore has too long an upper tail and overstates the chance of dew point above 25 °C: the 21% figure is probably a slight overestimate, and confidence in it is only moderate. In DJF the lower tail stays close to the line (−13.6 °C observed against −14.8 °C theoretical for the lowest point), so the normal model is reasonable for the cold dry days and the estimate P(< 0) = 57% is more credible. The upper DJF tail is dominated by the 4 December value of 26.17 °C, far above its theoretical quantile (about 12.8 °C) and above the next highest observation (8.6 °C). That point should be checked before it is read as a real weather event; it also inflates the DJF mean and SD. If it is removed, the mean becomes −1.29 °C and the SD 4.64 °C, giving P(< 0) = 61%, so the conclusion is essentially unchanged.

A weather process that helps explain the departure from normality is the limited moisture supply in summer. Dew point cannot rise much above the temperature of the upwind sea surface, and rainfall removes moisture, so the upper tail is cut off; dry subsiding air between moist spells produces the longer lower tail, hence the negative skew. The isolated very high DJF value would require an unusual warm moist intrusion in December at wind speeds high enough to prevent condensation; the neighbouring values make this physically implausible.

## 7. Was spring air moister than autumn air in Nanjing?

The question is whether the observed daily dew point in spring (MAM) has a higher mean than in autumn (SON). The hypotheses are H0: μ_MAM = μ_SON against H1: μ_MAM > μ_SON, tested at the 95% confidence level with a one-sided test (α = 0.05).

The two seasons are independent samples of daily values, with no pairing. Their standard deviations may differ, so a two-sample Welch t-test is the appropriate choice: it does not assume equal variances, and with n of about 90 the sampling distribution of the mean is close to normal by the central limit theorem. A pooled-variance t-test and a Mann-Whitney test are added as checks. Eq. (18) and Eq. (19) give the Welch statistic and its degrees of freedom ν. The sample means and standard deviations are listed in Table 7.

@EQB 18
@EQB 19

**Table 7** Observed dew point in spring and autumn (°C).

| Season | n | Mean | SD |
|---|---|---|---|
| Spring (MAM) | 92 | 10.05 | 4.97 |
| Autumn (SON) | 91 | 12.82 | 5.59 |

Worked calculation: the difference is 10.05 − 12.82 = −2.77 °C. The standard error is √(4.9667²/92 + 5.5942²/91) = √(0.2681 + 0.3439) = 0.782 °C. Then t = −2.7729/0.7823 = −3.544 with ν = 178.0. The one-sided p-value is P(T > −3.544) = 0.9998, which is far above 0.05, so H0 is not rejected: there is no statistical evidence that spring air was moister than autumn air. The 95% confidence interval for the difference (MAM − SON) is −4.32 to −1.23 °C, entirely below zero.

In fact the data show the opposite: autumn was significantly moister than spring. A two-sided test of equality gives p = 0.0005, rejecting equal means; the pooled-variance t is −3.547 with 181 degrees of freedom, and the one-sided Mann-Whitney test for spring > autumn gives p = 0.9999, the same conclusion.

Meteorologically this is plausible for Nanjing. September is still influenced by the western North Pacific subtropical high and by easterly flow around typhoons, which bring moisture from the warm ocean. Spring warms quickly, but the prevailing northerly air is dry and the seas are still cool, so the dew point stays lower. The difference of 2.77 °C in mean dew point is about half of the seasonal standard deviation of about 5 °C, a difference that matters for moisture-sensitive applications.

One limitation is that daily dew points are serially correlated (lag-1 correlations of about 0.8 in both seasons), so the nominal p-values are optimistic; the direction and size of the difference (2.77 °C), supported by the Mann-Whitney check, are unaffected.

## Summary

The model does a good job on the main features. It reproduces the seasonal cycle and the day-to-day moisture changes (r = 0.989 for the year and 0.962 in JJA), its mean bias is small (+0.58 °C for the year), and its warnings for muggy days are reliable: in JJA the hit rate is 98.6% with a false alarm ratio of 5.6%, and the skill scores against an independent forecast are 0.82 to 0.94.

The limitation that matters most to a forecast user is the systematic summer wet bias of +0.87 °C, combined with a summer RMSE of about 1.1 °C and a slightly compressed summer range (slope 1.072). Raw model dew points are therefore too high on average and somewhat too similar from day to day, which matters when a planner has to decide whether a day crosses the 22 °C muggy threshold. The annual RMSE of 1.57 °C is dominated by the suspect 4 December value; without it the annual RMSE is 0.97 °C.
