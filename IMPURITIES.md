# Impurity signals and API content

[Explorer](https://monanazari.github.io/OrbitRx/impurities.html) · [Plante et al., Figures 2–5 and Methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC12085706/) · [Source workbook](https://figshare.com/articles/dataset/28083524)

## What can be concluded?

At the 34-month ibuprofen visit, the traveling control mean for related compound C was 0.380% of the API standard. The 0.5 Gy mean was 0.390% and the 1 Gy mean was 0.345%. Relative to the traveling controls, label-based active content differed by +0.220 and +0.460 percentage points. The small upward contrast at 0.5 Gy was not repeated at 1 Gy. Both earlier visits are shown to avoid selecting only favorable differences. These are storage visits after a ground beam experiment, not chronic spaceflight.

The [USP reference standard listing](https://www.sigmaaldrich.com/US/en/product/usp/1335541) identifies compound C as 4′-isobutylacetophenone. A [separate heat and humidity study](https://pubmed.ncbi.nlm.nih.gov/19941407/) flags a toxicological hazard. That study cannot quantify human risk from these samples. No patient exposure, clinical toxicity, or causal effect is estimated. A signal increase alone cannot establish identity or toxicity. [FDA guidance on impurities in drug products](https://www.fda.gov/media/71351/download) distinguishes analytical reporting from qualification.

## Reproduction

Run `python -B impurities.py` and `python -B -m unittest test_impurities`. To reproduce extraction, pass the path to the [original XLSX](https://ndownloader.figshare.com/files/51358952) as the first argument. The script uses the existing irradiation.csv for the API assay. Data adapted from Plante et al. under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Workbook sheets 3–6 supply package-level summaries, not complete chromatograms or injection replicates. We excluded API peaks and SUM rows. Each retained cell carries source sheet, cell, package, nominal visit and corresponding API cell. Underscores in labels became spaces. Values are rounded to eight decimals to remove spreadsheet artifacts. ND and NA remain distinct. The 34-month promethazine block remains flagged in the extract but is never scored because of analytical alignment problems. Amoxicillin visit 2 has conflicting calendar dates and is treated only as nominal month 18.

For each product, visit and peak row, compare each exposed package mean (A and B) against the traveling mean (A and B). JSC controls remain in the extract. Both means require two numeric entries. Never substitute zero for a non-detect. Peaks identified only by numbers or retention times are not linked across visits. No total is inferred by summing peaks. No peak is classified as a new toxicant by this analysis.

The default absolute API gap of at most 1 percentage point is an exploratory screen, not an equivalence or regulatory criterion. Among 80 complete peak contrasts at that setting, 45 were higher, 15 equal and 20 lower. Repeated peaks, shared controls and repeated package codes make these counts dependent. Missingness can change the mix of peaks. Differences as small as half a reporting increment can arise from averaging. No hypothesis tests were run. The authors report incomplete replicate variance and no new radiation-associated impurity pattern. Neither an increase in toxicity nor absence of risk is established.
