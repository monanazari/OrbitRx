"""Refit Table I, PMC2689356, from published rounded rates."""
import csv
import json
from math import exp, log
from pathlib import Path
from statistics import linear_regression, mean

ROOT = Path(__file__).resolve().parent
R = 8.314472  # J / mol / K


def fit(points):
    if len(points) < 3 or len(set(t for t, _ in points)) != len(points):
        raise ValueError('At least three distinct temperatures required')
    if any(t <= -273.15 or k <= 0 for t, k in points):
        raise ValueError('Positive absolute temperatures and rates required')
    x = [1 / (t + 273.15) for t, _ in points]
    y = [log(k) for _, k in points]
    slope, intercept = linear_regression(x, y)
    residual = sum((v - intercept - slope * u)**2 for u, v in zip(x, y))
    return dict(lnA=intercept, ea=-slope*R/1000,
                r2=1 - residual/sum((v-mean(y))**2 for v in y))


def rate(model, t):
    return exp(model['lnA'] - 1000 * model['ea'] / (R * (t + 273.15)))


def build():
    groups = {}
    with (ROOT / 'thermal-rates.csv').open() as f:
        for row in csv.DictReader(f):
            groups.setdefault(row['ph'], []).append((float(row['temp_c']), float(row['k_per_day'])))
    models = {}
    for ph, points in groups.items():
        model = fit(points)
        checks = []
        for i, (t, k) in enumerate(points):
            reduced = fit(points[:i] + points[i+1:])
            held = rate(reduced, t)
            checks.append(dict(temp=t, observed=k, fitted=rate(model, t),
                               held=held, error_pct=100*abs(held/k-1)))
        models[ph] = dict(**model, checks=checks)
    return models


if __name__ == '__main__':
    models = build()
    (ROOT / 'thermal-fit.js').write_text('const thermalFits = ' + json.dumps(
        models, indent=2) + ';\n', encoding='utf8')
    for ph, model in models.items():
        print(ph, model['ea'], model['r2'], model['checks'][0])
