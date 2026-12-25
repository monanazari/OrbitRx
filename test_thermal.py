import unittest
from thermal import build, fit, rate


class ThermalTests(unittest.TestCase):
    def test_recover(self):
        target = dict(lnA=40, ea=120)
        result = fit([(t, rate(target, t)) for t in (40, 55, 70, 80)])
        self.assertAlmostEqual(result['ea'], 120)
        self.assertAlmostEqual(result['lnA'], 40)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            fit([(40, 0), (50, 1), (60, 2)])

    def test_series(self):
        models = build()
        self.assertEqual(len(models), 4)
        for model in models.values():
            self.assertEqual([r['temp'] for r in model['checks']], [40, 55, 70, 80])
            self.assertLess(rate(model, 20), rate(model, 40))
        self.assertAlmostEqual(models['4.5']['checks'][0]['held'], 0.005543006, places=8)
