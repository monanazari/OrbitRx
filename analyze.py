"""Descriptive analysis of NASA NTRS 20230018496, Table 3. Python 3.10+."""
import csv
import json
from pathlib import Path
from statistics import mean, median

from math import exp, log, sqrt
from statistics import linear_regression


def fit(days, values, model):
    response = list(map(log, values)) if model == "Exponential" else values
    return linear_regression([d - 13 for d in days], response)


def predict(params, day, model):
    slope, intercept = params
    value = intercept + slope * (day - 13)
    return exp(value) if model == "Exponential" else value


def evaluate(name, rows, column, model):
    days = [r[0] for r in rows]
    values = [r[column] for r in rows]
    full = fit(days, values, model)
    errors = [predict(full, d, model) - v for d, v in zip(days, values)]
    early = fit(days[:-1], values[:-1], model)
    estimate = predict(early, days[-1], model)
    return dict(formulation=name, group="Flight" if column == 1 else "Ground",
                model=model, slope=full.slope, intercept=full.intercept,
                fit_rmse_pp=sqrt(mean(e**2 for e in errors)),
                observed_880=values[-1], holdout_prediction=estimate,
                abs_error_pp=abs(estimate - values[-1]),
                persistence_error_pp=abs(values[-2] - values[-1]))



ROOT = Path(__file__).resolve().parent


def read_data():
    # Parse only the JSON literal. Never execute JavaScript.
    text = (ROOT / "observations.js").read_text(encoding="utf-8")
    data = json.JSONDecoder().raw_decode(text.split("const observations = ", 1)[1])[0]
    for name, rows in data.items():
        if [r[0] for r in rows] != [13, 353, 596, 880]:
            raise ValueError(f"Unexpected study days for {name}")
        if any(len(r) != 5 or min(r[1:3]) <= 0 for r in rows):
            raise ValueError(f"Invalid observation for {name}")
    return data


def summarize(name, rows):
    gaps = [ground - flight for _, flight, ground, *_ in rows]
    return dict(formulation=name, flight_loss_pp=rows[0][1] - rows[-1][1],
                ground_loss_pp=rows[0][2] - rows[-1][2],
                initial_gap_pp=gaps[0], final_gap_pp=gaps[-1],
                gap_change_pp=gaps[-1] - gaps[0],
                mean_gap_pp=mean(gaps), median_gap_pp=median(gaps))


def export(filename, records):
    with (ROOT / filename).open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=records[0], lineterminator="\n")
        writer.writeheader()
        for row in records:
            writer.writerow({k: round(v, 9) if isinstance(v, float) else v
                             for k, v in row.items()})


def report(data, summaries, fits):
    from html import escape
    parts = ['''<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OrbitRx | Paired analysis</title><link rel="stylesheet" href="style.css">
<style>
summary{cursor:pointer;color:#65e8c4;font-weight:600;padding:12px 0}
details{border-bottom:1px solid #33516c}svg{width:100%;background:#10263e;border-radius:12px}
td,th{font-variant-numeric:tabular-nums}td:nth-child(2){color:inherit}
@media(max-width:500px){body{padding:12px}table{font-size:12px}}
</style></head><body>
<header><strong>OrbitRx / Analysis</strong><a href="timeline.html">Mission timeline</a></header>
<p><a href="structure.html">Explore molecular structure and uncertainty →</a></p>
<h1>How did the flight–ground gap change?</h1>
<p>Four formulations · 16 matched time points · Days 13–880</p>
<p>Loss is the drop in active ingredient content from day 13 to day 880, in percentage points (pp) of labeled strength. The last column subtracts ground loss from flight loss.</p>
<table><thead><tr><th>Formulation</th><th>Flight</th><th>Ground</th><th>Difference</th></tr></thead><tbody>''']
    for s in summaries:
        parts.append(f"""<tr><td>{escape(s['formulation'])}</td><td>{s['flight_loss_pp']:.1f}</td>
<td>{s['ground_loss_pp']:.1f}</td><td>{s['gap_change_pp']:+.1f}</td></tr>""")
    parts.append('''</tbody></table><a href="paired.csv" download>Download paired statistics</a>
<h2>Could three observations predict day 880?</h2>
<p>We fit days 13, 353 and 596 separately for each group. The benchmark repeats the day 596 reading. Mean absolute error gives equal weight to all eight series. Lower is better.</p><main>''')
    for label, records, key in [('Linear', fits[::2], 'abs_error_pp'),
                                ('Exponential', fits[1::2], 'abs_error_pp'),
                                ('Repeat last value', fits[::2], 'persistence_error_pp')]:
        error = mean(round(r[key], 9) for r in records)
        parts.append(f'<label>{label}<strong>{error:.3f} pp</strong></label>')
    parts.append('''</main><p>One held-out day per series cannot establish which model generalizes better. Some series may favor the simpler benchmark.</p>
<h2>Inspect the fits</h2><p>White dots show measurements. Solid teal shows a linear fit and dashed amber an exponential fit. Curves use all four points. The tables below use only the first three to estimate day 880.</p>''')
    for i in range(0, len(fits), 2):
        pair = fits[i:i+2]
        name, group = pair[0]['formulation'], pair[0]['group']
        rows = data[name]
        col = 1 if group == 'Flight' else 2
        parts.append(f"""<details {'open' if i == 0 else ''}><summary>{escape(name)} · {group}</summary>
<small>Active ingredient (% of label) by study day</small>
<svg viewBox="0 0 460 228" role="img" aria-label="Full fits for {escape(name)}, {group}">""")

        def x(day):
            return 52 + 380 * (day - 13) / 867

        def y(value):
            return 16 + (110 - value) * 5

        for v in range(80, 111, 10):
            parts.append(f'<path d="M50 {y(v)} H445" stroke="#37506b"/><text x="10" y="{y(v)+5}" fill="white">{v}</text>')
        for r, color, dash in zip(pair, ['#65e8c4', '#ffbf78'], ['none', '7 5']):
            params = r['slope'], r['intercept']
            points = ' '.join(f"{x(d):.1f},{y(predict(params, d, r['model'])):.1f}"
                              for d in range(13, 881, 17))
            parts.append(f'<polyline points="{points}" stroke="{color}" stroke-width="3" stroke-dasharray="{dash}" fill="none"/>')
        for row in rows:
            cx = x(row[0])
            parts.append(f'<circle cx="{cx}" cy="{y(row[col])}" r="5" fill="white"><title>{row[col]}%</title></circle><text x="{cx}" y="202" fill="white" text-anchor="middle">{row[0]}</text>')
        parts.append(f'</svg><table><caption>Day 880 measured: {rows[-1][col]:.1f}%</caption><tr><th>Method</th><th>Estimate %</th><th>Error (pp)</th></tr>')
        for r in pair:
            parts.append(f"""<tr><td>{r['model']}</td><td>{r['holdout_prediction']:.2f}</td><td>{r['abs_error_pp']:.2f}</td></tr>""")
        parts.append(f"""<tr><td>Repeat last</td><td>{rows[-2][col]:.2f}</td><td>{pair[0]['persistence_error_pp']:.2f}</td></tr></table></details>""")
    parts.append('''<p><a download href="models.csv">Download parameters and errors</a></p>
<h2>What the data can tell us</h2>
<p>All four selected formulations showed more loss in flight over this interval. Day 13 was already in flight. These paired summaries cannot isolate a causal effect, establish degradation mechanisms or determine safety or shelf life.</p>
<p>Source: <a href="https://ntrs.nasa.gov/citations/20230018496">NASA evidence report, Table 3, p. 39</a> summarizing Du et al. (2011). <a href="https://github.com/monanazari/OrbitRx#python-analysis">Methods and reproduction</a></p></body></html>''')
    (ROOT / 'analysis.html').write_text('\n'.join(parts), encoding='utf-8')



def main():
    data = read_data()
    summaries = [summarize(name, rows) for name, rows in data.items()]
    export("paired.csv", summaries)
    fits = [evaluate(name, rows, column, model)
            for name, rows in data.items() for column in (1, 2)
            for model in ("Linear", "Exponential")]
    export("models.csv", fits)
    report(data, summaries, fits)


if __name__ == "__main__":
    main()
