# Evidence selection and interpretation

[Open the explorer](https://monanazari.github.io/OrbitRx/evidence.html)

This targeted review searched NASA NTRS, PubMed/PMC and journal pages for ISS pharmaceutical content, packaging, ground controls and time in flight. It is not a systematic review. The exploratory panel is separate from the original four-product model and rank analyses.

## Included data

- [Du et al. (2011), Methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085701/) describes matched kits returned at different times. [NASA NTRS 20230018496, Table 3, printed pp. 39–40](https://ntrs.nasa.gov/api/citations/20230018496/downloads/Pharm%20evidence%20report_12-20-23_FINAL.pdf#page=45) supplies central values and reported ± terms. We selected eight single-ingredient products with complete paired observations across four days. The source table concerns physical changes, so this is a selected subset. We excluded incomplete series and multi-ingredient rows.
- [2023 reanalysis, Concordance section](https://www.nature.com/articles/s41526-023-00271-6) identifies original-package exceptions. We inferred categories from that description and the Du methods. Five selected tablets were repacked in polypropylene. The two creams and suppository retained original packaging. These are inferred categories, not individual packaging records. The reanalysis adds context, not independent samples.
- [Wotring, Table I and pain reliever results](https://pubmed.ncbi.nlm.nih.gov/26546565/) supplies three repackaged tablets, aspirin 325 mg, acetaminophen 325 mg and ibuprofen 400 mg. NASA describes 550 days aboard ISS. Subsequent storage and assay timing matter. These are postflight snapshots, not direct day-550 assays or loss estimates. Blanks indicate unavailable or unextracted values. No matching controls were imputed.

## Other studies screened

- [Nowadly et al.](https://pubmed.ncbi.nlm.nih.gov/42550782/) assessed matched controls after delayed testing. No comparable four-date series was identified in the abstract.
- [Commercial EVA study](https://pubmed.ncbi.nlm.nih.gov/41847800/) addresses a different short-duration exposure including vacuum. It was not pooled with ISS storage.
- [NASA ExMC strategy](https://ntrs.nasa.gov/citations/20240001489) provides operational context rather than an independent measurement panel.

## Definitions

In evidence.csv, flight and ground are percentages of label strength. The pm fields preserve the reported ± terms. In duration.csv, each product's loss equals day 13 content minus content at the indicated day. Excess is flight loss minus ground loss for that product. Each column reports the group median in percentage points. No baseline is assumed before day 13. Different kits represent different days. There is no within-product packaging crossover. Neither package effects nor space-specific causes can be identified from these groups.

## Reproduction

Run python -B duration.py for the chart data. With requirements-chem.txt installed, run python -B conformers.py to rebuild the viewer. [PubChem additional records](https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/5826,5819,4173,5215,2244,1983,3672/property/SMILES,Title/JSON) complement compounds.json. Coordinates are a single RDKit ETKDGv3 embedding with seed 42, then MMFF optimization. The viewer omits counterions and excipients. CID 5215 represents sulfadiazine only, excluding silver. The acetonide is a sensitivity scenario. Ibuprofen geometry illustrates one stereoisomer of an unspecified input. These geometries do not measure degradation.
