# Thermal evidence audit

[Hawe et al., Table I](https://pmc.ncbi.nlm.nih.gov/articles/PMC2689356/) is the source of thermal-rates.csv. The reported apparent first-order rates describe loss of the main RP-HPLC oxytocin peak. We transcribed four independent pH series at 0.1 mg/mL in 50 mM phosphate buffer, type I glass vials. Each series has four temperature points. The relative SD entries are upper limits from the rate column footnotes, not exact uncertainties or weights. The 40°C setup used a stove and higher temperatures used water baths. Ambient humidity was not established as a matched variable.

## Scope of the targeted review

Searches of PubMed Central and journal articles focused on first-order rate tables, temperatures, formulation identity, assay endpoints and storage containers. We required at least three reported rates for the same formulation. The following evidence informs interpretation but was not pooled.

- [Controlled storage and cycling of commercial oxytocin ampoules](https://pmc.ncbi.nlm.nih.gov/articles/PMC6661635/) reports product-specific differences including changes in pH. These products cannot validate a different buffered solution.
- [Oxytocin preparations in Malawi and Rwanda](https://pmc.ncbi.nlm.nih.gov/articles/PMC7646793/) examines formulation effects. Additives and products matter.
- [Vitamin D3, Table 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC8147103/) provides rates for multiple water matrices, in inverse hours. Neither the matrix nor the drug is interchangeable with oxytocin.
- [Gatifloxacin, Table 7](https://pmc.ncbi.nlm.nih.gov/articles/PMC4310989/) concerns forced acid and alkaline degradation, not ordinary storage.
- [Accelerated predictive stability review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9693625/) provides context for choosing a model and considering moisture effects. The existing OrbitRx packaging contrasts vary temperature and humidity together, so they cannot identify a temperature-only coefficient.

This review is targeted, not exhaustive. No evidence here establishes a Mars-specific rate.

## Reproduction and limits

Run `python -B thermal.py` to rebuild thermal-fit.js, then `python -B -m unittest test_thermal`. Fit ln(k) against 1/T in kelvin separately for each pH. The slope is −Ea/R, using R = 8.314472 J/(mol K). Each holdout excludes exactly one rate. No replicate-level observations are available in this extraction.

At pH 4.5 the printed table gives 120.64 kJ/mol by ordinary least squares versus the authors' reported 116.3 kJ/mol. We cannot identify the cause. The alternative fixes Ea at 116.3 and estimates ln(A) as the mean of ln(k) + Ea/(RT). This is a sensitivity scenario, not an independent replication. The low-temperature and long-duration assumptions dominate interpretation.

The CSV gives a daily temperature flag and labels every row as belonging to an unvalidated mission scenario. Day 0 includes the first temperature for context. A blank fixed-Ea field means no alternative fit is shown. Under the first-order model, only integrated exposure matters for final retention. No parameter transfers to the earlier generic formulation.
