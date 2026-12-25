import unittest
from matched import contrasts, read


class MatchingTests(unittest.TestCase):
    def test_endpoints(self):
        rows = read()
        self.assertEqual(len(rows), 56)
        pairs = contrasts(rows)
        self.assertEqual(len(pairs), 34)
        for t, expected in [('6', [2.8, 38.0]), ('120', [0.1, 0.0])]:
            self.assertEqual([p['gap_pp'] for p in pairs if p['time'] == t], expected)

    def test_mismatch(self):
        for key in ('lot', 'product', 'time', 'temp_c', 'rh_pct', 'denominator'):
            rows = read()
            rows[0][key] = 'changed'
            with self.assertRaises(ValueError):
                contrasts(rows)

    def test_duplicate(self):
        rows = read()
        with self.assertRaises(ValueError):
            contrasts(rows + rows[:1])
