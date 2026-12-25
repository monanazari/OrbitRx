"""Read the Plante et al. Figshare workbook with Python's standard library."""
import csv
import json
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from decimal import Decimal

ROOT = Path(__file__).resolve().parent
ARMS = ['JSC', 'Travel', '0.5 Gy', '1 Gy']


def extract(book):
    with zipfile.ZipFile(book) as z:
        strings = [''.join(t.itertext()) for t in ET.fromstring(z.read('xl/sharedStrings.xml'))]
        sheet = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
    cells = {}
    for c in sheet.findall('.//{*}c'):
        v = c.findtext('{*}v')
        if v:
            cells[c.get('r')] = strings[int(v)] if c.get('t') == 's' else v
    if cells['F3'] != 'Exper. Control A' or cells['K3'] != '1 Gy B':
        raise ValueError('Unexpected workbook layout')
    rows = []
    for start in (5, 10, 15, 20):
        for i, month in enumerate((2, 18, 34)):
            for j, col in enumerate('DEFGHIJK'):
                address = col + str(start + i)
                rows.append(dict(product=cells['A'+str(start)], nominal_month=month,
                                 arm=ARMS[j//2], package=col + str(start-1),
                                 sample=cells[col+str(start-1)], label_pct=cells[address],
                                 source_cell=address))
    return rows


def compare(rows):
    results = []
    for product in dict.fromkeys(r['product'] for r in rows):
        for month in (2, 18, 34):
            means = {}
            for arm in ARMS:
                group = [r for r in rows if r['product'] == product and
                         int(r['nominal_month']) == month and r['arm'] == arm]
                if len(group) != 2 or {r['sample'][-1] for r in group} != {'A','B'}:
                    raise ValueError('Need two distinct packages')
                means[arm] = sum(Decimal(r['label_pct']) for r in group)/2
            results.append(dict(product=product, month=month,
                                travel=float(means['Travel']), jsc=float(means['JSC']),
                                low=float(means['0.5 Gy']), high=float(means['1 Gy']),
                                gap500=float(means['0.5 Gy']-means['Travel']),
                                gap1000=float(means['1 Gy']-means['Travel'])))
    return results


def save(name, rows):
    with (ROOT/name).open('w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=rows[0], lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)


if __name__ == '__main__':
    if len(sys.argv) > 1:
        save('irradiation.csv', extract(sys.argv[1]))
    with (ROOT/'irradiation.csv').open() as file:
        summary = compare(list(csv.DictReader(file)))
    save('beam-summary.csv', summary)
    (ROOT/'beam-data.js').write_text('const beamData = '+json.dumps(summary, indent=2)+';\n')
