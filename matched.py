"""Compute within-stratum contrasts only, without pooling different assays."""
import csv
import json
from collections import defaultdict
from pathlib import Path
from decimal import Decimal

ROOT = Path(__file__).resolve().parent
KEYS = ('study', 'product', 'lot', 'temp_c', 'rh_pct', 'time_unit', 'time', 'denominator')
ARMS = {'PMC4350494': ('Original blister', 'Unit dose', 'Pharmacy blister'),
        'PMC7467217': ('Intact blister', 'Damaged blister')}


def contrasts(rows):
    groups = defaultdict(dict)
    for row in rows:
        key = tuple(row[k] for k in KEYS)
        arm = row['package']
        if arm in groups[key]:
            raise ValueError('Duplicate arm')
        groups[key][arm] = Decimal(row['content_pct'])
    results = []
    for key, values in groups.items():
        ref, *alternatives = ARMS[key[0]]
        if set(values) != {ref, *alternatives}:
            raise ValueError('Unmatched package or condition')
        for alt in alternatives:
            results.append(dict(zip(KEYS, key), reference=ref, alternative=alt,
                                reference_pct=float(values[ref]), alternative_pct=float(values[alt]),
                                gap_pp=float(values[ref]-values[alt])))
    return results


def read():
    with (ROOT / 'matched.csv').open(encoding='utf8') as file:
        return list(csv.DictReader(file))


if __name__ == '__main__':
    data = contrasts(read())
    with (ROOT / 'contrasts.csv').open('w', newline='', encoding='utf8') as file:
        writer = csv.DictWriter(file, fieldnames=data[0], lineterminator='\n')
        writer.writeheader()
        writer.writerows(data)
    (ROOT / 'contrasts.js').write_text('const matches = ' + json.dumps(data, indent=2)
                                        + ';\n', encoding='utf8')
