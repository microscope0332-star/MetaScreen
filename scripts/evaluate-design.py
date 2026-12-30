"""Reproduce the offline design comparison on SYNERGY+ v4.0 using Python 3 and Node."""
import argparse
import csv
import hashlib
import json
from pathlib import Path
import subprocess
import http.client
import time
import urllib.request
import zipfile

HERE = Path(__file__).resolve().parent
MANIFEST = json.loads((HERE / "synergy-files.json").read_text())
STATES = ["KEEP", "EXCLUDE_SUGGESTED", "REVIEW_REQUIRED"]


def checked_file(cache, file_id, digest, download):
    path = cache / file_id
    if not path.exists() and download:
        url = f"https://dataverse.nl/api/access/datafile/{file_id}?format=original"
        for attempt in range(4):
            try:
                with urllib.request.urlopen(url, timeout=90) as response:
                    data = response.read()
                break
            except (OSError, http.client.IncompleteRead):
                if attempt == 3:
                    raise
                time.sleep(2 ** attempt)
        if hashlib.sha256(data).hexdigest() != digest:
            raise ValueError(f"Unexpected download for {file_id}")
        path.write_bytes(data)
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError(f"File changed: {file_id}")
    return path


def records(path):
    result = {}
    with zipfile.ZipFile(path) as archive:
        for name in sorted(archive.namelist()):
            for row in json.loads(archive.read(name)):
                key = row["id"].lower()
                if key in result:
                    raise ValueError("Repeated work")
                index = row.get("abstract_inverted_index_cleaned") or row.get("abstract_inverted_index") or {}
                words = sorted((n, w) for w, offsets in index.items() for n in offsets)
                result[key] = [row.get("title") or "", " ".join(w for n, w in words)]
    return result


def score(predictions, labels):
    matrix = [[0, 0, 0], [0, 0, 0]]
    if len(predictions) != len(labels):
        raise ValueError("Missing predictions")
    for status, label in zip(predictions, labels):
        if label not in ("0", "1"):
            raise ValueError("Unknown reference label")
        matrix[int(label)][STATES.index(status)] += 1
    return matrix


def evaluate(cache, download):
    report = {}
    seen = set()
    for key, files in MANIFEST.items():
        meta, works, labels = [checked_file(cache, n, sha, download) for n, sha in files.items()]
        if json.loads(meta.read_bytes())["key"] != key:
            raise ValueError("Wrong review")
        items = records(works)
        if seen.intersection(items):
            raise ValueError("Overlapping review IDs")
        seen.update(items)
        # The prediction process receives only [title, abstract] pairs. No data files or IDs.
        batch = list(items.values())
        output = subprocess.run(
            ["node", str(HERE / "predict-design.mjs")],
            input=json.dumps(batch).encode(), stdout=subprocess.PIPE, check=True,
        )
        runs = json.loads(output.stdout)
        if set(runs) != {"workbench", "exercise"}:
            raise ValueError("Missing or unexpected screening mode")
        with labels.open(encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.DictReader(handle))
        truth = {r["openalex_id"].lower(): r["label_included"] for r in rows}
        if items.keys() != truth.keys() or len(truth) != len(rows):
            raise ValueError("Labels must join one-to-one on OpenAlex ID")
        report[key] = {
            "records": len(items),
            "missing_abstract": sum(not abstract for title, abstract in batch),
            "predictions_sha256": hashlib.sha256(output.stdout).hexdigest(),
            "matrix": {k: score(v, [truth[i] for i in items]) for k, v in runs.items()},
        }
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cache", type=Path)
    parser.add_argument("--download", action="store_true")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    report = evaluate(args.cache, args.download)
    print(json.dumps(report, indent=2))
    if args.check and report != json.loads((HERE.parent / "docs/design-results.json").read_text()):
        raise SystemExit("Benchmark results differ")
