# Scientific audit

## Scope

The scientific references are the submitted Genes manuscript *Chromosome-Wide Recovery and Boundary Evaluation of Human CpG Island Annotations Using Machine Learning*, its supplement and the corresponding Final Dataset. [Data manifest](DATA_MANIFEST.md) identifies the source files. [Verification report](PARITY_REPORT.md) distinguishes fresh inference from checks using stored predictions.

| Area | Finding and resolution |
| --- | --- |
| Model identity | The native 500-tree booster matches the fitted Compact LightGBM classifier. Startup verifies SHA-256, feature count and tree count. No weights changed. |
| Inference | Feature order, ambiguity filtering, score threshold and region construction agree with the benchmark. Direct scanning now treats lowercase bases consistently with the API and feature extractor. |
| Precision | The API previously rounded region means and maxima to six decimals. JSON and CSV now retain the computed scores. BED uses the existing integer display scale. |
| Input | The counter and sequence viewer had separate FASTA parsers. They now share record handling. Failed file loads clear stale selections and the run control checks record lengths and count. |
| Attribution | An earlier manuscript title, incomplete authorship and unverified profile fields were present. The citation now uses the submitted title and author list. Software and supervision follow the contribution statement. |
| Benchmarks | The previous table references belonged to an earlier draft. Displayed results now cite the submitted tables, identify the relevant split and distinguish the sampled-window cutoff from the region scan threshold. |
| Extra analyses | Removed the Compact length breakdown, Compact error histogram and unsupported short-island comparison. Length recall and the two Figure S2 plots describe Neural8 only. |
| Boundary populations | Table 6 uses each model’s own positive-overlap matches. The common-reference comparison uses the intersection of matched reference IDs. All-reference percentages count missed islands as failures. |

## Interpretation

The benchmark measures recovery of the UCSC hg38 computational annotation. Training used chr1–16, validation chr17–18 and testing chr19–22. Earlier test exposure limits the comparison to retrospective evidence. Neural8 refers to the primary eight-channel network. The separate controlled training runs do not supply the deployed model.

Only Compact LightGBM runs on submitted sequences. Coordinates refer to each input record. An input lacks the reference labels needed to compute performance or endpoint errors. The dense calibration assessment in Table S5 concerns Neural8. The live score does not establish a calibrated probability, biological activity, methylation status or clinical significance.
