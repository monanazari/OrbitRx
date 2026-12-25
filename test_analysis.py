import math
import unittest
from analyze import read_data, summarize, evaluate


class AnalysisTests(unittest.TestCase):
    def test_paired_change(self):
        data = read_data()
        self.assertEqual(len(data), 4)
        for name, rows in data.items():
            s = summarize(name, rows)
            self.assertAlmostEqual(s['gap_change_pp'], s['flight_loss_pp'] - s['ground_loss_pp'])

    def test_exact_trends(self):
        for model in ['Linear', 'Exponential']:
            rows = []
            for t in (13, 353, 596, 880):
                v = 100 - t / 100 if model == 'Linear' else 100 * math.exp(-t / 5000)
                rows.append([t, v, v])
            result = evaluate('test', rows, 1, model)
            self.assertAlmostEqual(result['abs_error_pp'], 0)
            self.assertAlmostEqual(result['fit_rmse_pp'], 0)

    def test_no_holdout_leakage(self):
        for model in ['Linear', 'Exponential']:
            rows = read_data()['Acyclovir tablet']
            before = evaluate('test', rows, 1, model)
            rows[-1][1] += 10
            after = evaluate('test', rows, 1, model)
            self.assertEqual(before['holdout_prediction'], after['holdout_prediction'])
            self.assertNotEqual(before['slope'], after['slope'])
