# Packaging evidence audit

[Interactive comparisons](https://monanazari.github.io/OrbitRx/packaging.html)

## Question and screening

How much does reported active ingredient content differ between packages of the same product and lot at a shared time and storage condition? This targeted review searched PubMed/PMC, journal full texts and supplements, and NASA NTRS. Search concepts included repackaging, original blister, same batch, dose administration aids, chemical stability, potency, humidity and assay. Background reading included the [2022 systematic review](https://academic.oup.com/ijpp/article/30/2/93/6569882). This is a focused extraction, not an exhaustive systematic review.

We required an identified product and lot, a contemporaneous package comparator, common reported storage conditions and a quantitative chemical endpoint. Visual changes, dissolution alone, unmatched baseline comparisons and between-brand contrasts were insufficient. The unit of comparison is a product at a given time and environment. Multiple dates do not create independent batches.

## Included comparisons

1. [Dabigatran etexilate, Methods and Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC4350494/). Pradaxa 110 mg, lot 205749. At 25°C we extracted the parenthesized percentages of initial concentration for three arms across 12 tabulated dates. Humidity is unknown. The methods mention days 4 and 70, absent from the table. We did not interpolate or substitute regression summaries. The two contrasts share a reference. Small endpoint differences do not demonstrate equivalence. Nominal study temperature is shared but microenvironmental differences cannot be ruled out.
2. [Misoprostol, PLOS ONE](https://doi.org/10.1371/journal.pone.0238628), [S1 Table](https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0238628.s002). Kontrac 200, batch E0571. The integrity comparison uses the same batch in both arms. Values are percentages of label strength. Month zero is shared across conditions and arms. The chamber targets were 25°C and 60% RH or 40°C and 75% RH, with reported tolerances of ±2°C and ±5% RH. The six-month contrast of contrasts is (86.2 − 48.2) − (94.8 − 92.0) = 35.2 percentage points. This is a descriptive interaction with the combined environment. It cannot separate heat from humidity or compare two intact package materials. Data adapted from the linked S1 Table under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Only the matched batch and central assay results were retained.

## Relevant evidence kept separate

- [Levothyroxine study](https://doi.org/10.1186/s41120-022-00062-5). The comparison of marketed presentations does not establish a common batch across all package types. A shared active ingredient is insufficient.
- [Other dabigatran storage study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6319415/). Repackaged storage conditions and control measurements do not supply the same package-by-time contrast as the 25°C trial. No cross-study subtraction.
- [Du et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085701/) and [2023 reanalysis](https://www.nature.com/articles/s41526-023-00271-6). Flight and ground comparisons are available, but packaging varies with product identity. The reanalysis is not a new experiment.
- [NASA evidence report](https://ntrs.nasa.gov/citations/20230018496) and [ExMC strategy](https://ntrs.nasa.gov/citations/20240001489) motivate packaging comparisons. No matched flight package crossover was identified in the material reviewed.

## Reproduce

Run `python -B matched.py` and `python -B -m unittest test_matched`. The 56 arm-time records in matched.csv yield 34 contrasts in contrasts.csv and contrasts.js. Shared baselines and reference arms mean those contrasts are dependent. Blank RH is unreported, never zero. Each gap is reference minus alternative at that time. Central values alone do not quantify uncertainty. No pooled effect, clinical recommendation, shelf-life extension or spaceflight prediction follows.
