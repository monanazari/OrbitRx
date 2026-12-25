"""Read impurity worksheets in the Plante et al. Figshare workbook."""
import csv
import json
import sys
import zipfile
import xml.etree.ElementTree as ET
from decimal import Decimal
from radiation import ROOT, save

MONTH = {'2018': 2, '2019': 18, '2021': 34}


def extract(book):
    with (ROOT / 'irradiation.csv').open() as f:
        assays = {(r['sample'], int(r['nominal_month'])): r for r in csv.DictReader(f)}
    records = []
    with zipfile.ZipFile(book) as z:
        strings = [''.join(t.itertext()) for t in ET.fromstring(z.read('xl/sharedStrings.xml'))]
        for sheet in range(3, 7):
            xml = ET.fromstring(z.read(f'xl/worksheets/sheet{sheet}.xml'))
            for row in xml.findall('.//{*}row'):
                cells = {}
                for c in row.findall('{*}c'):
                    value = c.findtext('{*}v')
                    if value:
                        cells[c.get('r')[0]] = strings[int(value)] if c.get('t') == 's' else value
                if row.get('r') == '1':
                    header = cells
                if cells.get('A') not in MONTH:
                    continue
                month = MONTH[cells['A']]
                name = cells.get('C', '').replace('_', ' ')
                if name.lower() in ('acetaminophen','apap not reported','ibuprofen',
                                    'ibu not reported','promethazine','amoxicillin','nmt'):
                    continue
                for col in 'EFGHIJKL':
                    sample = header[col]
                    api = assays[sample, month]
                    v = cells.get(col, '')
                    try:
                        v = str(round(float(v), 8))
                    except ValueError:
                        pass
                    records.append(dict(product=api['product'], month=month, arm=api['arm'],
                                        sample=sample, peak=cells.get('B',''), name=name,
                                        reported_pct=v, api_pct=api['label_pct'], sheet=sheet,
                                        cell=col+row.get('r'), api_cell=api['source_cell'],
                                        excluded=int(sheet == 6 and month == 34)))
    return records


if __name__ == '__main__' and len(sys.argv) > 1:
    save('impurity-readings.csv', extract(sys.argv[1]))


def contrast(rows):
    groups = {}
    for r in rows:
        if int(r['excluded']):
            continue
        key = (r['product'], int(r['month']), r['peak'], r['name'])
        groups.setdefault(key, {}).setdefault(r['arm'], []).append(r)

    def average(pair, key):
        if len(pair) != 2 or {x['sample'][-1] for x in pair} != {'A','B'}:
            raise ValueError('Expected packages A and B')
        if any(x[key] in ('ND','NA','') for x in pair):
            return None
        return sum(Decimal(x[key]) for x in pair)/2

    output = []
    for (product, month, peak, name), arms in groups.items():
        control = arms['Travel']
        for dose in ('0.5 Gy','1 Gy'):
            exposed = arms[dose]
            a, b = [average(pair, 'reported_pct') for pair in (control, exposed)]
            api = average(exposed, 'api_pct') - average(control, 'api_pct')
            output.append(dict(product=product, month=month, peak=peak, name=name,
                               arm=dose, api_gap=float(api),
                               travel=float(a) if a is not None else None,
                               exposed=float(b) if b is not None else None,
                               gap=float(b-a) if None not in (a,b) else None,
                               travel_pair=' / '.join(x['reported_pct'] for x in control),
                               exposed_pair=' / '.join(x['reported_pct'] for x in exposed)))
    return output


if __name__ == '__main__':
    with (ROOT / 'impurity-readings.csv').open() as f:
        results = contrast(csv.DictReader(f))
    save('impurity-gaps.csv', results)
    (ROOT / 'impurity-data.js').write_text('const peaks = ' + json.dumps(
        results, separators=(',', ':')) + ';\n', encoding='utf8')
