from monte_carlo import ROOT, frozen, simulate
import json

results = {}
for ph, model in frozen().items():
    results[ph] = {}
    for w in (0.5, 2, 5):
        result = simulate(model, w, seed=2026)
        results[ph][str(w)] = result['scores']
        print(ph, w, [round(v, 3) for v in result['scores'].values()])
(ROOT / 'mc-repeat.js').write_text('const repeatScores = ' +
    json.dumps(results, indent=2, allow_nan=False) + ';\n', encoding='utf8')
