# Radiation chemistry and the mission twin

[Evidence explorer](https://monanazari.github.io/OrbitRx/radiation.html) · [Package values](irradiation.csv) · [Contrasts](beam-summary.csv)

## Evidence selection

Targeted searches of NASA NTRS, PubMed, PMC, research repositories and journal articles covered simulated galactic cosmic radiation, ISS pharmaceutical stability, ionizing radiation, radiolysis and aqueous oxytocin. The quantitative panel requires drug-specific content measurements, an exposure arm, comparable controls and a time label. This is not a systematic review.

- [Plante et al. (2025)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12085706/) exposed four lot-matched solid oral products at the NASA Space Radiation Laboratory using a mixed-ion GCR simulation on day zero. Storage followed exposure. The traveling controls underwent shipment without the beam. The Johnson Space Center controls remained behind. The paper reports no consistent radiation-dependent change in API content. This does not establish zero effect.
- [NASA ExMC pilot review](https://ntrs.nasa.gov/citations/20210022084) provides program context. It is not counted as another independent experiment.
- [ISS ibuprofen experiment](https://pubmed.ncbi.nlm.nih.gov/39444063/) and [author manuscript](https://nottingham-repository.worktribe.com/OutputFile/40870176) examine different tablet compositions and exposures inside and outside the station. Mission durations and environmental stresses differed. Neither the formulation differences nor in-flight changes can be converted directly into a coefficient for the commercial 400 mg tablet.
- [Du et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085701/) compared flight with matched ground storage. The flight environment includes multiple exposures. Do not equate that contrast with an isolated radiation effect.
- [Oxytocin photodegradation](https://pubmed.ncbi.nlm.nih.gov/22623074/) and [oxidative disulfide chemistry](https://doi.org/10.1021/acsomega.6c09201) provide mechanism context. UV exposure is not a substitute for mixed-ion irradiation. No matched chronic GCR dose response for the existing oxytocin solution was identified.

## Provenance and calculation

Adapted from Plante et al., [Figshare workbook](https://figshare.com/articles/dataset/28083524) and [supplemental tables 3 and 5](https://pmc-oa-opendata.s3.amazonaws.com/PMC12085706.1/41526_2025_469_MOESM1_ESM.pdf), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The 96 workbook values in the API Content sheet matched Supplemental Table 5. The package column points to the workbook header cell and sample is the package code. Values are percentages of label strength. Months 2, 18 and 34 are nominal study visits. The middle amoxicillin row has a conflicting date (2019 label, December 2018 date). We retain the nominal visit without estimating a time slope.

For each drug and visit, average the two packages per condition and subtract the traveling mean from each irradiated mean. These are descriptive differences in percentage points, not a reconstruction of the paper's mixed model. The same traveling reference is used twice. No day-zero assay is inferred. Assay variation and differences between packages matter. API content, impurity profiles and dissolution are distinct endpoints.

Use Python 3.10+ and run `python -B radiation.py` to regenerate the summaries. To import the [source workbook](https://ndownloader.figshare.com/files/51358952), pass its path as the first argument. Run `python -B -m unittest test_radiation`.

## Integration boundary

Sum each phase's assumed absorbed dose rate (mGy/day) times its duration and divide by 1000 to obtain Gy. This is a scenario dose at the product. No crew equivalent dose is calculated. Compare magnitudes only. The 0.5 and 1 Gy arms are nominal targets. Supplementary Table 3 gives measured front doses of 422.7–465.3 and 864.4–932.4 mGy respectively. Equal cumulative dose does not match dose rate, particle spectrum, shielding, physical state or storage history.

The existing four-control demo still has an illustrative radiation term. The evidence explorer does not fit, interpolate or modify it. The Arrhenius and Monte Carlo models remain temperature-only. A predictive radiation term would require matched formulation and packaging, relevant dose rates and radiation quality, independent replicates, baseline and impurity measurements, and independent validation.
