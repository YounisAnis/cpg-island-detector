import json
from pathlib import Path

from scripts.build_results_json import build

ROOT = Path(__file__).resolve().parents[1]
MODELS = ("Neural8", "Compact LightGBM")
METRICS = ("precision", "recall", "f1")


def test_t6_source_and_independent_region_parity():
    summary, hist = build()
    for filename, data in (("results_summary", summary), ("boundary_hist", hist)):
        assert json.loads((ROOT / f"static/data/{filename}.json").read_text(encoding="utf-8")) == data
    tables = json.loads((ROOT / "tests/fixtures/paper_numbers.json").read_text(encoding="utf-8"))
    assert summary["tables"] == tables
    models = summary["models"]
    assert [models[name]["predictions"] for name in MODELS] == [5459, 5121]
    assert all(model["islands"] == 4522 for model in models.values())
    for key, value in tables["Table 3"]["settings"].items():
        assert summary["parameters"][key] == value
    win = next(r for r in tables["Table 2"]["rows"] if r[0].startswith("Compact"))
    assert [round(summary["balanced_compact"][k], 3) for k in ("f1", "mcc", "ap")] == win[1:4]
    assert win[4] is None
    for name, *values in tables["Table 4"]["rows"]:
        assert [round(models[name]["cutoffs"][c][k], 3)
                for c in ("0.5", "0.0") for k in METRICS] == values
    for tab in ("Table S6", "Table S3"):
        for label, *values in tables[tab]["rows"]:
            cutoff = "0.0" if "overlap" in label else str(float(label.split()[-1]))
            keys = ("tp", "maximum_cardinality") if tab == "Table S3" else ("tp", "fp", "fn", "f1")
            assert [round(models[name]["cutoffs"][cutoff][k], 3)
                    for name in MODELS for k in keys] == values
    for rule, chrom, islands, *values in tables["Table 5"]["rows"]:
        rows = [models[name]["chromosomes"][rule][chrom] for name in MODELS]
        assert all(row.get("islands") == islands for row in rows)
        assert [round(row[k], 3) for row in rows for k in METRICS] == values
    for row, data in zip(tables["Table S8"]["rows"], summary["length"], strict=True):
        assert row[1:] == [data["recovered"], data["islands"], round(data["recall"], 3)]
    for name, endpoint, *values in tables["Table 6"]["rows"]:
        b = models[name]["boundary"]
        i = ("start", "end").index(endpoint)
        assert [b["pairs"], b["signed"][i], b["absolute"][i],
                *(round(q[i], 1) for q in b["quantiles"])] == values
    for bp, *counts in tables["Table S13"]["rows"]:
        assert [models[name]["boundary"]["within"][str(bp)] for name in MODELS] == counts
    paired = summary["paired"]
    for bp, total, *counts in tables["Table S14"]["rows"]:
        assert all(paired[n]["pairs"] == total == 3875 for n in MODELS)
        assert [paired[n]["within"][str(bp)] for n in MODELS] == counts
    assert [paired[n]["absolute"] for n in MODELS] == [[46, 46], [47, 46]]
    assert [4049 - sum(hist[k]) for k in ("start", "end")] == [286, 290]
