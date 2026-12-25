import unittest
import numpy as np
from monte_carlo import calibration, rates, remaining, simulate, frozen
from thermal import rate


class MonteCarloTests(unittest.TestCase):
    def test_center(self):
        for model in frozen().values():
            k = rates(np.zeros((1, 5)), calibration(model), 2)
            np.testing.assert_allclose(k[0], [rate(model, t) for t in (20, 28, 20)])
            self.assertEqual(remaining(k, 0)[0], 100)
            self.assertAlmostEqual(remaining(k, 210)[0], 100*np.exp(-210*k[0, 0]))
            self.assertAlmostEqual(remaining(k)[0], 100*np.exp(-420*k[0, 0]-675*k[0, 1]))

    def test_repeatable(self):
        m = frozen()['4.5']
        result = simulate(m, 2, n=5000)
        self.assertEqual(result, simulate(m, 2, n=5000))
        for _, low, median, high in result['curve']:
            self.assertTrue(0 <= low <= median <= high <= 100)

    def test_temperature_off(self):
        scores = simulate(frozen()['4.5'], 0, n=1000)['scores']
        self.assertTrue(all(v == 0 for k, v in scores.items() if 'temperature' in k))
