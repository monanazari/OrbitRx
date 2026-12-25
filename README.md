# OrbitRx

[Launch the Mars mission twin](https://monanazari.github.io/OrbitRx/mars.html) · Synthetic prototype, v1

An offline Three.js demo for comparing the percentage of active ingredient remaining in matched flight and ground samples.

**Synthetic teaching data only.** No NASA measurements, clinical guidance, or trained model are included.

Open index.html in a modern browser. Adjust either slider with arrow keys. The teal vial on the left represents flight. The amber vial on the right represents ground. Move the pointer vertically over the vials to tilt the camera. Run node test.js to check the arithmetic.

![OrbitRx demo](preview.png)

## Reading the result

Both samples start at 100%. Excess loss in percentage points equals ground remaining minus flight remaining. With 90% in flight and 94% on Earth, the losses are 10% and 6%. The difference is 4 percentage points. Color height encodes retention, not liquid volume.

- index.html connects the controls to both outputs.
- compare.js calculates the signed difference.
- scene.js builds the vials and scales the fill from a fixed base.
- vendor contains Three.js r160 and its license.

## Next research milestone

Start with [NASA NTRS 20080014099](https://ntrs.nasa.gov/citations/20080014099). Locate a public table with paired measurements and verify reuse terms. Record source page, formulation, packaging, duration, storage, baseline, assay units and uncertainty. Compare only compatible pairs. Flag missing values and document confounders before interpreting any difference. A single pair cannot establish causation.

## Explore

[Live demo](https://monanazari.github.io/OrbitRx/) · [Code walkthrough](https://monanazari.github.io/OrbitRx/learn.html)

## Prior work and research question

- [Du et al. (2011)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085701/) compared flight and matched ground kits. Use the paired observations as a candidate source, after checking data availability and rights.
- [2023 reanalysis](https://www.nature.com/articles/s41526-023-00271-6) estimated degradation rates. Do not count this as an independent replication of the earlier dataset. A relative rate increase is different from the percentage-point gap shown here.
- [NASA ExMC strategy (2024)](https://ntrs.nasa.gov/citations/20240001489) provides operational context.
- [Nowadly et al. (2026)](https://pubmed.ncbi.nlm.nih.gov/42550782/) used lot-matched controls. Delayed testing after expiration matters for interpretation.

**Proposed sensitivity analysis.** How much does the estimated flight–ground difference change when we require matching lot, packaging, duration and assay denominator? Display each exclusion with a reason and a source row. Separate unknown from mismatched metadata. Report the number of eligible pairs before and after each filter. If no comparable pairs remain, show insufficient evidence. Avoid treating repeated timepoints as independent experiments. This is a proposed workflow, not a claim of novelty.

## Scenario log

Choose **Record scenario** after adjusting the sliders. Use **Load** to restore a pair without modifying recorded rows. Records exist only in the current page until a reload. **Export CSV** saves the synthetic values locally. The signed gap is ground retention minus flight retention in percentage points. Repeated entries are scenarios, not independent observations.

## [Mission timeline](https://monanazari.github.io/OrbitRx/timeline.html)

The simulator link draws a straight line from 100% to each user-selected endpoint over 365 days. This is a synthetic illustration. The NASA view uses a separate 80–110% scale and actual day spacing. Only the markers correspond to reported values.

**Source.** [NASA NTRS 20230018496, Table 3, printed page 39 (PDF page 45)](https://ntrs.nasa.gov/api/citations/20230018496/downloads/Pharm%20evidence%20report_12-20-23_FINAL.pdf#page=45), summarizing [Du et al. (2011)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085701/). These are published summaries, not raw assay records. The subset includes four single-ingredient formulations with complete paired values on this page. No missing observations were imputed.

The report lists control before flight. observations.js stores flight first, then control, followed by their corresponding ± terms. The export preserves the source identifier, formulation and reported terms without assuming a confidence level. The gap compares content relative to label strength, not change from a measured preflight baseline. Results cannot establish a spaceflight effect or guide clinical use.

### What does 100% mean?

Select **Day 13 in each group** to divide each reported central value by its own group's first observation and multiply by 100. For the acyclovir ground series, day 880 is 100.1% of label strength and about 93.4% of day 13. Normalization hides initial differences. Day 13 is already in flight. No uncertainty propagation is assumed. The CSV always preserves the reported values.

## Python analysis

[Open the analysis report](https://monanazari.github.io/OrbitRx/analysis.html) · [Paired statistics](paired.csv) · [Model results](models.csv)

From the repository root, use Python 3.10+ with the standard library only.

```sh
python -B -m unittest -v test_analysis
python -B analyze.py
```

The script parses the JSON data inside observations.js and regenerates both CSVs and analysis.html. Inputs are published central values. We use unweighted regression because individual measurements and covariance are unavailable. Means and medians give each sampled day equal weight, regardless of spacing.

For t = days since day 13, linear regression fits C = intercept + slope × t in percentage points of label strength. Exponential regression fits ln(C) = intercept + slope × t, with slope in inverse days. Both intercepts are estimated. Full-fit RMSE and held-out absolute errors use the original percentage-point scale. Holdout predictions are refit from the first three dates. The persistence error is repeated on each model row for convenience.

The four selected products are a descriptive subset. Repeated study days and matched groups are not independent replications. No significance tests, causal estimates, safety thresholds or shelf-life projections are inferred.

## [Structure and uncertainty](https://monanazari.github.io/OrbitRx/structure.html)

Use Python 3.13 in a virtual environment. The earlier analysis remains dependency-free.

```sh
python -m pip install -r requirements-chem.txt
python -B sensitivity.py
python -B chemistry.py
python -B associations.py
python -B -m unittest test_analysis test_structure
```

**Sensitivity.** Each endpoint can move up or down by its reported ± term. The worst-case radius adds the two endpoint terms for flight loss and all four terms for excess loss. This deterministic exercise gives no coverage probability. It ignores unmeasured systematic errors and does not infer a sampling distribution.

**Reference structures.** [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/4927,31307,135398513,2764,6436/property/SMILES,Title/JSON) supplied the SMILES in compounds.json. RDKit calculates average molecular weight, Crippen logP, TPSA and hydrogen bond donor and acceptor counts for these exact reference representations. The alternate cream is a sensitivity scenario only. No product identity has been confirmed from lot records.

**Rank analysis.** Each comparison uses four formulations once each. Ties use mean ranks. The 20 rows cross five descriptors, two outcomes and two cream assumptions. Omission checks remove one product at a time. These checks do not propagate measurement uncertainty into the ranks. They do not support generalization to other products.

## [Packaging, duration and 3D molecular viewer](https://monanazari.github.io/OrbitRx/evidence.html)

Explore 32 paired observations across eight products and three separate flight-only snapshots. Drag to rotate a reference molecule or use the arrow keys. [Study selection and limitations](EVIDENCE.md) · [Data](evidence.csv) · [Medians](duration.csv). This expanded panel is separate from the original four-product timeline, regression and descriptor analyses.

## [Same-lot packaging comparisons](https://monanazari.github.io/OrbitRx/packaging.html)

[Evidence audit](PACKAGING.md) · [Arm values](matched.csv) · [Computed contrasts](contrasts.csv). Two terrestrial studies compare different packages or package integrity within a batch. We keep them separate from the ISS data.

## Three-year Mars mission scenario model

The prototype uses a fictional formulation and three assumed phases (210, 675 and 210 days). Day zero is an initial condition. Each CSV row after day zero reports the inputs for that day and retention at the end of the day. The initial row lists outbound settings for context. Pinning copies the scenario to a separate reference. Reloading clears all changes.

Run `node test-mars.js` to check the closed-form reference, boundaries, monotonicity and input range validation. No installation is required. The model uses a hypothetical exponential decay rate with a temperature multiplier, a package-dependent moisture term and an additive absorbed dose term. See mars-model.js for all coefficients. These choices illustrate sensitivity only. They are neither estimated from the project's measured datasets nor validated against a physical system. The model has no telemetry, pharmacological validation or uncertainty calibration. Do not use it to set expiry dates, choose packaging for real medicines or plan flight supplies.

## [Temperature-only Arrhenius twin](https://monanazari.github.io/OrbitRx/thermal.html)

[Study selection, equation and reproducibility](THERMAL.md) · [Published rate data](thermal-rates.csv). The thermal mode uses oxytocin research solutions and separates measured rates from extrapolated projections. The original four-control mode remains synthetic.
[External validation audit](https://monanazari.github.io/OrbitRx/validation.html) · [Search and exclusions](VALIDATION.md). External accuracy below 40°C remains unknown.

## [Monte Carlo mission uncertainty](https://monanazari.github.io/OrbitRx/monte-carlo.html)

[Reproduction and assumptions](MONTE_CARLO.md) · [Summary CSV](mc-summary.csv). Four separate pH fits, three hypothetical temperature ranges and two random seeds. All mission projections remain unverified extrapolations.

## [Radiation chemistry and mission dose](https://monanazari.github.io/OrbitRx/radiation.html)

[Evidence audit](RADIATION.md) · [Package measurements](irradiation.csv). The Mars simulator transfers phase dose rates for comparison with nominal beam doses. The measured oral product results remain independent of scenario settings.

## [Impurity explorer](https://monanazari.github.io/OrbitRx/impurities.html)

[Methods and limitations](IMPURITIES.md) · [Package readings](impurity-readings.csv) · [Matched differences](impurity-gaps.csv). Compare API and impurity measurements without inferring toxicity from peak size.
