# CpG Island Detector

A FastAPI and vanilla JavaScript research demo for forward-strand CpG island detection on DNA or FASTA records. Compact LightGBM scores each eligible window. The detector returns record-relative, zero-based, half-open regions and a score track. Scores are model outputs. The Benchmarks page reports selected results from the submitted manuscript. Only Compact LightGBM runs on user input.

## Research Dataset and Evaluation

The research dataset, trained models, experimental configurations,
source code and evaluation results accompanying the manuscript
are available in the following repository.

**Chromosome-Wide Recovery and Boundary Evaluation of Human
CpG Island Annotations Using Machine Learning**

- [Research Dataset Repository](https://github.com/YounisAnis/cpg-island-region-benchmark)
- [Download Complete Dataset (v1.1.0)](https://github.com/YounisAnis/cpg-island-region-benchmark/releases/tag/v1.1.0)
- [Download Evaluation Results](https://github.com/YounisAnis/cpg-island-region-benchmark/releases/download/v1.1.0/07_Evaluation.zip)

The research collection includes the human reference genome
(hg38), CpG island annotations, labelled sequence windows,
trained models, chromosome-wide predictions, boundary evaluation
and results from 27 controlled training experiments.

## Run locally

Use Python 3.13. Create a virtual environment, activate it, then run the following from the repository root.

```sh
python -m pip install -r requirements.txt
python -m uvicorn app.main:app
```

Open the local address printed by Uvicorn. Select the chromosome 21, 100 kb example, run detection, then select a region to highlight it on the track. The 200 bp examples demonstrate individual window scores.

## Verify

```sh
python -m pip install -r requirements-dev.txt
python -m pytest -x tests/test_model_parity.py::test_t1_exact_float32_scores
python -m pytest -x
```

The tests compare all 51,502 balanced test scores exactly, scan a 5 Mb chromosome 21 interval and independently reconstruct region matches from the saved predictions and reference BED. The static data checks use the submitted manuscript and supplementary table numbers. See the [data manifest](docs/DATA_MANIFEST.md) for source paths and hashes.

Rebuild the static data from the fixtures with these commands.

```sh
python scripts/make_examples.py
python scripts/build_results_json.py
```

## Existing Render deployment

The repository includes the existing Render blueprint. The configured service starts Uvicorn with `app.main:app` and checks `/api/v1/health`. Request limits are 500,000 bases, 10 records and 1,048,576 body bytes. The scoring time budget is 25 seconds.

After deployment, check the model digest and all four example responses against this checkout.

```sh
python scripts/smoke.py https://cpg-island-detector.onrender.com
```

See the [model card](model/MODEL_CARD.md), [scientific audit](docs/SCIENTIFIC_AUDIT.md), [interface notes](docs/INTERFACE.md) and [verification report](docs/PARITY_REPORT.md).
