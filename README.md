# OrbitRx

An offline Persian-language Three.js demo for comparing the percentage of active ingredient remaining in matched flight and ground samples.

**Synthetic teaching data only.** No NASA measurements, clinical guidance, or trained model are included.

Open index.html in a modern browser. Adjust either slider with arrow keys. Move the pointer vertically over the vials to tilt the camera. Run node test.js to check the arithmetic.

![OrbitRx demo](preview.png)

## Reading the result

Both samples start at 100%. Excess loss in percentage points equals ground remaining minus flight remaining. With 90% in flight and 94% on Earth, the losses are 10% and 6%. The difference is 4 percentage points. Color height encodes retention, not liquid volume.

- index.html connects the controls to both outputs.
- compare.js calculates the signed difference.
- scene.js builds the vials and scales the fill from a fixed base.
- vendor contains Three.js r160 and its license.

## Next research milestone

Start with [NASA NTRS 20080014099](https://ntrs.nasa.gov/citations/20080014099). Locate a public table with paired measurements and verify reuse terms. Record source page, formulation, packaging, duration, storage, baseline, assay units and uncertainty. Compare only compatible pairs. Flag missing values and document confounders before interpreting any difference. A single pair cannot establish causation.
