# Monte Carlo methods

[Dashboard](https://monanazari.github.io/OrbitRx/monte-carlo.html) · [Calibration](THERMAL.md) · [External audit](VALIDATION.md)

Install requirements-mc.txt in a Python 3.13 environment. Run the following from the repository root.

```sh
python -B monte_carlo.py
python -B repeat_mc.py
python -B -m unittest test_mc
```

## Input distributions

Each pH is a separate fit. The four rates at 40–80°C per pH come from [Hawe et al., Table I](https://pmc.ncbi.nlm.nih.gov/articles/PMC2689356/). The frozen fit is verified before simulation. All mission temperatures are below 40°C.

Write x = 1/T in kelvin and center x at its sample mean. The fitted log rate is the mean log rate plus slope times centered x. Under independent constant-variance Gaussian log residuals the two centered estimates are uncorrelated. We draw independent normal deviations using plug-in standard errors s/sqrt(4) for the level and s/sqrt(sum of squared centered x) for the slope, converting the latter to activation energy. This avoids treating the uncentered log prefactor and activation energy as independent. Each mission shares a single parameter pair across all phases.

Residual s uses only two degrees of freedom. Its sampling uncertainty is omitted. This approximation can understate variation. Neither reported RSD ceilings nor the discrepancy in the paper's pH 4.5 activation energy are modeled as distributions. The bands are conditional simulation percentiles, not validated prediction intervals.

Phase temperatures are 20, 28 and 20°C with independent uniform offsets within ±0.5, ±2 or ±5°C, held fixed over 210, 675 and 210 days. No sensor data informed these ranges. Retention is 100 × exp(−sum of rate times duration). Percentiles at selected days are pointwise. Only the day 1095 rows contain sensitivity scores.

## Total effects

For each scenario draw two independent 100,000-row matrices A and B. The chart uses A. Replace column j of A by the corresponding column of B to get C. Estimate the Jansen total effect as mean((Y(A) − Y(C))²) / (2 × variance(Y(A))). Y is the final percentage remaining, not log retention. Scores include interactions and need not add to one. They measure variance under these assumptions, not causal contribution to decline. The duration and warmer center of the surface phase are part of the assumed design.

Repeat with a second seed. For comparability, scenarios reuse random numbers within a seed. Flag absolute changes over 0.05 or estimates above one. This is a diagnostic heuristic, not a convergence guarantee. Near-zero responses can produce strongly skewed distributions and noisy variance estimates. The pH 7 estimates in particular warrant caution. No cross-pH ranking, clinical endpoints or effects of uncalibrated factors are inferred.
