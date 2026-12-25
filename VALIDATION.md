# Low-temperature external validation audit

**Status: no eligible independent series identified.** This is a targeted search of accessible records. A negative search does not show that no data exist.

## Frozen target

[Hawe et al., methods and Table I](https://pmc.ncbi.nlm.nih.gov/articles/PMC2689356/) used oxytocin 0.1 mg/mL in 50 mM phosphate at pH 2.0, 4.5, 7.0 or 9.0. About 9 mL was stored in 10R Type I glass. The target is disappearance of the main RP-HPLC peak, with a first-order rate in inverse days. Temperatures were 40, 55, 70 and 80°C. The earlier fit at [ed9023a](https://github.com/monanazari/OrbitRx/blob/ed9023ae43b3494bd511d7c1e70792a7d663ef01/thermal-fit.js) is unchanged. No candidate was used to select or refit parameters.

## Search trail

Sources included Europe PMC, PubMed Central, journal pages and supplementary patent screening. Example Europe PMC queries:

- `TITLE_ABS:oxytocin AND ("50 mM phosphate" OR "50 mmol/L phosphate") AND (stability OR degradation) AND OPEN_ACCESS:Y`
- `TITLE:oxytocin AND ("phosphate buffer" OR "sodium phosphate") AND (stability OR degradation) AND OPEN_ACCESS:Y`

Additional searches combined 100 µg/mL, 0.1 mg/ml, pH 4.5, 4°C, 21°C, 25°C, 30°C, 37°C, RP-HPLC, glass vials and storage. Screening distinguished formulation buffers from analytical mobile phases. Open-access filters, indexing and missing formulation details can hide eligible observations. This was not a registered systematic review.

## Candidate decisions

| Record | Reason excluded from scoring |
|---|---|
| [Hawe et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC2689356/) | Training study. Its discussion of other products does not create independent observations of this solution. |
| [Avanti et al., citrate study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085697/) | Similar concentration and pH, but citrate or acetate buffers. A refrigerated comparator is not an absolute low-temperature decay series. |
| [Zinc and aspartate study](https://repository.ubaya.ac.id/3362/13/The%20Formation%20of%20Oxytocin%20Dimers%20is%20Suppressed%20by%20the%20Zinc%E2%80%93Aspartate%E2%80%93Oxytocin%20Complex.pdf) | 0.1 mg/mL at pH 4.5, but 10 mM aspartate and 6R vials. |
| [18-crown-6 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7931373/) | The citrate/phosphate arm uses 0.25 mg/mL and a different buffer system. |
| [Commercial ampoules](https://pmc.ncbi.nlm.nih.gov/articles/PMC6661635/) | Includes 30°C and refrigerated cycling. Commercial 10 IU/mL products have different compositions. |
| [Malawi and Rwanda preparations](https://pmc.ncbi.nlm.nih.gov/articles/PMC7646793/) | Commercial formulations at 30°C. Label strength and excipients cannot be substituted for the target main peak time course. |
| [Oxidative degradation](https://doi.org/10.1021/acsomega.6c09201) | UV stress and different phosphate conditions. |
| [EP2161030A1, examples](https://patents.google.com/patent/EP2161030A1/en) | Supporting patent only. Recovery versus refrigerated controls does not quantify the controls' own loss from time zero. |

## Evaluation rule

Require independent samples, a traceable source, matching formulation, pH, container, constant temperature below 40°C and the same endpoint. An absolute time course needs its own baseline and compatible time units. Never treat a missing value, a reference-normalized 100%, a detection bound or a label-strength percentage as an observed rate. Keep distinct lots separate. No clinical or shelf-life inference follows.

Run `python -B external_check.py` to verify the frozen artifact, export unscored predictions and reproduce the internal low-edge check. The latter fits 55, 70 and 80°C only and compares against 40°C from the same paper. The primary metric for future independently verified positive rates is absolute relative error. No external error is currently estimable.
