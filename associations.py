"""Descriptive rank comparisons for four selected formulations."""
from statistics import correlation
import json
from analyze import read_data, ROOT, export
from sensitivity import sensitivity
from chemistry import descriptors, structures

CIDS = {'Promethazine suppository': 4927, 'Triamcinolone cream': 31307,
        'Acyclovir tablet': 135398513, 'Ciprofloxacin tablet': 2764}


def ranks(values):
    return [1 + sum(v < x for v in values) + (values.count(x)-1)/2 for x in values]


def rho(x, y):
    return correlation(ranks(x), ranks(y))


def build():
    molecules = {r['CID']: descriptors(r) for r in structures()}
    outcomes = [sensitivity(k, rows) for k, rows in read_data().items()]
    results = []
    for cream in (31307, 6436):
        mapping = {**CIDS, 'Triamcinolone cream': cream}
        for outcome in ('flight', 'excess'):
            y = [s[outcome] for s in outcomes]
            for key in ('mw', 'clogp', 'tpsa', 'hbd', 'hba'):
                x = [molecules[mapping[s['formulation']]][key] for s in outcomes]
                subset = [rho(x[:i]+x[i+1:], y[:i]+y[i+1:]) for i in range(len(x))]
                results.append(dict(cream=cream, outcome=outcome, descriptor=key,
                                    rho=rho(x, y), omit_min=min(subset), omit_max=max(subset)))
    return dict(molecules=molecules, outcomes=outcomes, mapping=CIDS, results=results)


if __name__ == '__main__':
    data = build()
    export('ranks.csv', data['results'])
    (ROOT / 'structure-data.js').write_text('const study = ' + json.dumps(data, indent=2)
                                             + ';\n', encoding='utf-8')
