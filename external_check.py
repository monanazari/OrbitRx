"""Audit the archived fit without modifying or retraining it."""
import csv
import hashlib
import json
from pathlib import Path
from thermal import fit, rate

ROOT = Path(__file__).resolve().parent
DIGEST = 'b2aea7c1856c6037f3b82de9c813106affc5cab62ef4067961b9e2a694eaf194'


def frozen():
    text = (ROOT / 'thermal-fit.js').read_text(encoding='utf8')
    if hashlib.sha256(text.encode()).hexdigest() != DIGEST:
        raise ValueError('Frozen calibration changed. Check model version.')
    return json.loads(text.split(' = ', 1)[1].strip().removesuffix(';'))


def edge(model):
    points = [(row['temp'], row['observed']) for row in model['checks']]
    train = [(t, k) for t, k in points if t > 40]
    observed = dict(points)[40]
    predicted = rate(fit(train), 40)
    return observed, predicted, abs(predicted/observed-1)*100


def main():
    models = frozen()
    with (ROOT / 'external-audit.csv').open('w', newline='') as file:
        writer = csv.writer(file, lineterminator='\n')
        writer.writerow(['ph','temp_c','predicted_per_day','observed_per_day','error_pct','status'])
        for ph, model in models.items():
            for t in (4, 20, 21, 25, 30, 37):
                writer.writerow([ph, t, rate(model, t), '', '', 'unverified_extrapolation'])
            obs, pred, error = edge(model)
            writer.writerow([ph, 40, pred, obs, error, 'internal_holdout'])


if __name__ == '__main__':
    main()
