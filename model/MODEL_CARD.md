# Compact LightGBM

The live detector loads a native binary-objective LightGBM Booster from `compact82_booster.txt`. SHA-256 is checked at startup. It has 500 trees and 82 features. T1 verifies feature order and exact float32 prediction parity.

| Artifact | SHA-256 |
| --- | --- |
| Supplied Booster | ee1852d5e2bed2ad25e9d1b928e8472ad3427f159b0271590c3f01c744873a8d |
| Original compact82_4f086816606c770cc9a1.joblib | c9c5bbd13f4ea6b303391254f45fdea3e541a825dea2f732b949022304fec043 |

The native model bytes match the booster embedded in the original classifier. The export helper is an offline utility for that trusted classifier. The server loads the native model directly. See the [data manifest](../docs/DATA_MANIFEST.md).

## Input and decision rule

Each complete 200 bp forward window contributes 16 dinucleotide and 64 trinucleotide frequencies in A, C, G, T order, followed by GC fraction and observed-to-expected CpG. Counts overlap. Ambiguous words contribute zero, with 199 and 198 possible positions in the denominators. The CpG ratio is zero if either C or G is absent.

The scan advances 50 bp and omits windows with more than 20 ambiguous bases. A hit has score ≥ 0.99. Hits join when their window spans overlap or the intervening gap is at most 100 bp. The first and last hit centres define the zero-based half-open interval. A retained interval spans at least 150 bp. Mean and maximum use hit windows only.

The sampled classification comparison uses 0.5. The deployed region settings are the locked settings in Table 3. Table 4 reports pooled strict region F1 of 0.722 for Compact LightGBM and 0.712 for Neural8. These are retrospective hg38 annotation-recovery results. A model score alone cannot establish methylation or clinical relevance.
