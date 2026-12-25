"""Build package summaries without pooling unmatched studies."""
import csv
import json
from statistics import median
from analyze import ROOT, export


def build():
    with (ROOT / 'evidence.csv').open(encoding='utf-8') as file:
        rows = list(csv.DictReader(file))
    paired = [r for r in rows if r['ground']]
    summary = []
    for package in ('Original', 'Repacked'):
        group = [r for r in paired if r['package'] == package]
        start = {r['product']: r for r in group if r['days'] == '13'}
        for day in (13, 353, 596, 880):
            current = [r for r in group if int(r['days']) == day]
            if len(current) != len(start) or {r['product'] for r in current} != set(start):
                raise ValueError('Unbalanced panel')
            def losses(key):
                return [float(start[r['product']][key]) - float(r[key]) for r in current]
            flight, ground = losses('flight'), losses('ground')
            summary.append(dict(package=package, day=day, n=len(current),
                                flight=round(median(flight), 3),
                                ground=round(median(ground), 3),
                                excess=round(median(f-g for f, g in zip(flight, ground)), 3)))
    return rows, summary


if __name__ == '__main__':
    rows, summary = build()
    export('duration.csv', summary)
    (ROOT / 'panel.js').write_text('const panel = ' + json.dumps(
        dict(rows=rows, summary=summary), indent=2) + ';\n', encoding='utf-8')
