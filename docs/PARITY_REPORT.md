# Verification report

Local checks used Python 3.13, NumPy 2.1.3, SciPy 1.16.3 and LightGBM 4.6.0. They cover the application, fixtures and selected manuscript results. They do not constitute another scientific experiment.

## Inference

| Check | Outcome |
| --- | --- |
| Classifier | Native booster bytes occur intact in the final joblib artifact. No deserialization was required for this check. |
| Balanced test windows | All 51,502 freshly predicted float32 scores exactly matched the saved vector. The single window containing N has 17 N bases. |
| Table 2 | Compact LightGBM at 0.5 gave 25,327 TP, 25,090 TN, 777 FP and 308 FN. F1, MCC and AP round to 0.979, 0.958 and 0.998. The Compact Brier cell stays blank as in the manuscript. |
| Fresh dense scan | All 99,997 eligible window starts and scores in chr21 [30,000,000, 35,000,000) matched the saved scan exactly. The 47 regions at least 400 bp from the patch edges matched positions, hit counts, mean and maximum scores. |
| Saved dense scans | Applying the web region caller to 4,032,148 stored Compact scores yielded exactly the 5,121 saved regions across chr19–22, including hit counts and scores. This check reused saved scores across the four chromosomes. |

## Benchmarks

The independent evaluator reconstructs overlap candidates from the reference BED and the two region CSVs. Greedy one-to-one matching runs separately at positive overlap and IoU thresholds of 0.10, 0.25, 0.50 and 0.75. Ties follow chromosome, prediction start, reference start and row identifiers. The maximum-cardinality comparison is a separate sensitivity check.

- Tables 2 and 3 were checked against the balanced-window summaries and validation selection. Table 3 contains the locked settings. The merge gap was fixed during selection.
- Tables 4 and 5 and Tables S3 and S6 agree with recomputed pooled metrics for the primary models, chromosome results, macro averages, match counts and cutoff sensitivity.
- Table 6 and Table S13 use 4,049 Neural8 and 3,955 Compact LightGBM matches. Both endpoints fell within 100 bp on 2,593 and 2,553 matches respectively. The alternate denominator is all 4,522 islands.
- Table S14 uses 3,875 common reference islands. Tests verify counts for both populations at 25, 50, 100 and 200 bp. They also check the common-reference median absolute errors.
- Table S8 and Figure S2 use Neural8. The histogram omits 286 start and 290 end errors outside ±300 bp. Summary calculations include the tails.

## Application

The local suite passed 33 tests. The HTTP smoke check matched all four built-in examples, including full-precision region scores. Local Chrome checks covered desktop and mobile layouts, theme switching, uploads, record selection, skipped windows, sorting, region selection, JSON, CSV and BED downloads, benchmark charts and the manuscript citation. The remote service was outside the local verification.
