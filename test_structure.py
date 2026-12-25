import unittest
from associations import build, ranks
from sensitivity import sensitivity


class StructureTests(unittest.TestCase):
    def test_bounds(self):
        rows = [[13, 90, 92, 1, 2], [880, 80, 90, 3, 4]]
        result = sensitivity('example', rows)
        self.assertEqual((result['excess_low'], result['excess_high']), (-2, 18))

    def test_ties(self):
        self.assertEqual(ranks([6, 6, 3, 4]), [3.5, 3.5, 1, 2])

    def test_structure_switch(self):
        data = build()
        self.assertEqual(len(data['molecules']), 5)
        self.assertEqual(len(data['results']), 20)
        scores = [round(r['rho'], 3) for r in data['results']
                  if r['descriptor'] == 'clogp' and r['outcome'] == 'flight']
        self.assertEqual(scores, [0.6, 0.0])
