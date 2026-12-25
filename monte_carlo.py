"""Conditional uncertainty of the frozen thermal model, not clinical outcomes."""
import csv
import json
import numpy as np
from external_check import frozen, ROOT
from thermal import R

SEED = 1095
N = 100_000
DAYS = np.array([210, 675, 210])
CENTERS = np.array([20., 28., 20.])
FACTORS = ['Activation energy', 'Log rate at pivot', 'Outbound temperature',
           'Surface temperature', 'Return temperature']


def calibration(model):
    points = model['checks']
    x = 1 / (273.15 + np.array([r['temp'] for r in points]))
    y = np.log([r['observed'] for r in points])
    slope = -1000 * model['ea'] / R
    resid = y - (model['lnA'] + slope*x)
    sigma = np.sqrt(resid @ resid / (len(x)-2))
    pivot = x.mean()
    return dict(pivot=pivot, log_k=model['lnA'] + slope*pivot,
                ea=model['ea'], se_log=sigma/np.sqrt(len(x)),
                se_ea=R*sigma/(1000*np.linalg.norm(x-pivot)))


def draw(rng, n):
    return np.column_stack((rng.standard_normal((n, 2)), rng.uniform(-1, 1, (n, 3))))


def rates(z, fit, width):
    # Independent centered OLS coordinates preserve the slope/intercept covariance.
    ea = fit['ea'] + fit['se_ea']*z[:, 0:1]
    anchor = fit['log_k'] + fit['se_log']*z[:, 1:2]
    inv_t = 1 / (273.15 + CENTERS + width*z[:, 2:])
    return np.exp(anchor - (1000/R)*ea*(inv_t-fit['pivot']))


def remaining(k, day=1095):
    elapsed = np.clip(day - np.array([0, 210, 885]), 0, DAYS)
    return 100*np.exp(-np.sum(k*elapsed, axis=1))


def simulate(model, width, n=N, seed=SEED):
    fit = calibration(model)
    rng = np.random.default_rng(seed)
    a, b = draw(rng, n), draw(rng, n)
    k = rates(a, fit, width)
    y = remaining(k)
    variance = np.var(y, ddof=1)
    scores = {}
    for j, name in enumerate(FACTORS):
        mixed = a.copy()
        mixed[:, j] = b[:, j]
        shifted = remaining(rates(mixed, fit, width))
        scores[name] = float(np.mean((y-shifted)**2)/(2*variance))
    days = sorted(set(range(0, 1096, 73)) | {210, 885})
    curve = [[d, *np.percentile(remaining(k, d), [5, 50, 95]).tolist()] for d in days]
    return dict(n=n, width=width, curve=curve, scores=scores, fit=fit)


def main():
    data = {}
    with (ROOT / 'mc-summary.csv').open('w', newline='') as f:
        writer = csv.writer(f, lineterminator='\n')
        writer.writerow(['ph','offset_bound_c','n','day','p05_pct','p50_pct','p95_pct',
                         *['total_'+s.lower().replace(' ', '_') for s in FACTORS]])
        for ph, model in frozen().items():
            data[ph] = {}
            for width in (0.5, 2, 5):
                result = simulate(model, width)
                data[ph][str(width)] = result
                for row in result['curve']:
                    writer.writerow([ph, width, N, *row,
                                     *(result['scores'].values() if row[0] == 1095 else ['']*5)])
                print(ph, width, [round(v, 3) for v in result['curve'][-1]],
                      [round(v, 3) for v in result['scores'].values()])
    (ROOT / 'mc-results.js').write_text('const simulations = ' +
        json.dumps(data, indent=2, allow_nan=False) + ';\n', encoding='utf8')


if __name__ == '__main__':
    main()
