"""Materialize public inputs without labels, or independently rescore a frozen run."""
from pathlib import Path
from hashlib import sha256
import argparse
import csv
import json
import runpy

HERE = Path(__file__).resolve().parent
FILES = json.loads((HERE / 'online-files.json').read_bytes())
shared = runpy.run_path(str(HERE / 'evaluate-design.py'))
STATES = 'KER'


def prepare(cache, download):
    cache.mkdir(parents=True, exist_ok=True)
    seen = set()
    for alias, spec in FILES.items():
        def checked(name):
            return shared['checked_file'](cache, *spec['files'][name], download)
        meta = json.loads(checked('metadata.json').read_bytes())
        if meta['key'] != spec['key']:
            raise ValueError('Unexpected review')
        works = shared['records'](checked('works_1.zip'))
        omit = set(spec['omit'])
        if not omit.issubset(range(len(works))):
            raise ValueError('Omission outside review')
        rows = [[k, *pair] for i, (k, pair) in enumerate(works.items()) if i not in omit]
        ids = {r[0] for r in rows}
        if seen.intersection(ids):
            raise ValueError('Duplicate OpenAlex ID')
        seen.update(ids)
        criteria = meta['publication']['eligibility_criteria']
        batch = dict(records=rows, criteria=criteria)
        raw = json.dumps(batch, ensure_ascii=False).encode()
        path = cache / (alias + '.json')
        if path.exists() and json.loads(path.read_bytes()) != batch:
            raise ValueError('Existing input has changed')
        if not path.exists():
            path.write_bytes(raw)
        yield alias, rows, set(works), spec


def score(cache, download, alias, rows, ids, spec, pred):
    codes = pred['decisions']
    channels = pred['paths']
    if len(codes) != len(rows) or len(channels) != len(rows) or set(channels)-set('AVL'):
        raise ValueError('Missing decisions or unknown path')
    ordered = sha256('\n'.join(r[0] for r in rows).encode()).hexdigest()
    if ordered != pred['order']:
        raise ValueError('Row order mismatch')
    path = shared['checked_file'](cache, *spec['files']['labels.csv'], download)
    with path.open(encoding='utf-8-sig', newline='') as f:
        labels = list(csv.DictReader(f))
    ref = {r['openalex_id'].lower(): r['label_included'] for r in labels}
    if set(ref) != ids or len(ref) != len(labels):
        raise ValueError('Unmatched or repeated reference keys')
    truth = [ref[r[0]] for r in rows]
    result = {}
    for name, selected in {
        'all': range(len(rows)),
        'titleOnly': [i for i, row in enumerate(rows) if not row[2]],
        'validAPI': [i for i, channel in enumerate(channels) if channel == 'A'],
    }.items():
        decisions = [shared['STATES'][STATES.index(codes[i])] for i in selected]
        result[name] = shared['score'](decisions, [truth[i] for i in selected])
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cache', type=Path)
    parser.add_argument('--download', action='store_true')
    parser.add_argument('--score', type=Path, help='Ordered decisions file')
    parser.add_argument('--check', action='store_true', help='Check the published run')
    args = parser.parse_args()
    if args.check and args.score:
        parser.error('Choose either --check or --score')
    docs = HERE.parent / 'docs'
    preds = json.loads((docs / 'online-decisions.json' if args.check else args.score).read_bytes()) if args.check or args.score else None
    results = {}
    for alias, rows, ids, spec in prepare(args.cache, args.download):
        if preds is None:
            print(alias, len(rows))
        else:
            results[alias] = score(args.cache, args.download, alias, rows, ids, spec, preds[alias])
    if preds is not None:
        if results.keys() != preds.keys():
            raise ValueError('Unexpected review set')
        print(json.dumps(results))
    if args.check and results != json.loads((docs/'online-results.json').read_bytes()):
        raise SystemExit('Published matrices differ')
