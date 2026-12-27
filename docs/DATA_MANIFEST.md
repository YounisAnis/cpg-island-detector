# Data manifest

Paths in the source column are relative to the Final Dataset. The app loads only the native booster for inference. The repository includes the small fixtures needed to verify the implementation and rebuild the static pages.

| Repository file | Source or transformation |
| --- | --- |
| `model/compact82_booster.txt` | Native booster embedded in `04_models/compact_lightgbm/compact82_4f086816606c770cc9a1.joblib`. See the [model card](../model/MODEL_CARD.md) for both hashes. |
| `tests/fixtures/test_windows.csv.gz` | Decompresses to `02_windows/primary/200bp/test_windows.csv` byte for byte. |
| `tests/fixtures/compact82_test_scores.npy` | Float32 scores from `07_evaluation/balanced_windows/CompactLightGBM_balanced_predictions.npz` in test-window order. |
| `tests/fixtures/cpgIslandExt_hg38.bed` | Exact copy of `01_reference/cpgIslandExt_hg38.bed`. Evaluation selects chr19–22. |
| `tests/fixtures/chr21_30000001_35000000.fa` | Indexed sequence from `01_reference/hg38.fa`, chr21 [30,000,000, 35,000,000), preserving case. The FASTA label uses a one-based inclusive interval. |
| `tests/fixtures/CompactLightGBM_shared_regions.csv` | Exact copy of `07_evaluation/regions/CompactLightGBM/regions.csv`. |
| `tests/fixtures/Neural8_regions.csv` | Exact copy of `07_evaluation/regions/Neural8/regions.csv`. |
| `tests/fixtures/paper_numbers.json` | Selected rows and columns from the submitted tables. Document and page are given per table. The manuscript determines which values are displayed. |

The full dataset also supplies `10_code/benchmark.ipynb`, `06_validation/validation_selection.csv`, the balanced-window summaries, and the saved positions and scores in `05_scans/positions/200bp` and `05_scans/CompactLightGBM`. These are external audit inputs.

## SHA-256

| Source or local fixture | Digest |
| --- | --- |
| `main.pdf` | `4955dd199b986f2e13464b366f7ac611d59781353d79ffebe35e1711d84ca585` |
| `Supplementary.pdf` | `5383b9ebcffc578bf9e3dd5aeb4805554315e2b604ad9d8dc5df8d1ffb31debc` |
| `chr21_30000001_35000000.fa` | `edb3984201af354cd6dbbdd356a312d140bcb71aa9e776f40216f47ff9a2f325` |
| `compact82_test_scores.npy` | `f29e13279561c91d20107230fc6196dbbe4697c4c450a797574b199bbda221e1` |
| `CompactLightGBM_shared_regions.csv` | `42895d34bf0e261908f0537f362d842098a64009035fd51d6917a1e425626e54` |
| `cpgIslandExt_hg38.bed` | `0720d8675016544afc13926ce1989a0d06c7d7109509cb17f16606f4475d4e84` |
| `Neural8_regions.csv` | `8b26603e229b63460ccd4d5dbe840345183f7178f1f067d0992bfcbd6d725c2c` |
| `paper_numbers.json` | `00299dd96b76872a9cac1b731699f12dacdb4c8fc9b46dc30d79911a8497f91f` |
| `test_windows.csv.gz` | `6f2db0de90f32b1bf5d5517411a8e7a5b3bd1fb025dd05f15030878a2d67543c` |
