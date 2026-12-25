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
