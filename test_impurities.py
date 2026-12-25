import csv
import unittest
from impurities import ROOT, contrast


class ImpurityTests(unittest.TestCase):
    def setUp(self):
        with (ROOT / 'impurity-readings.csv').open() as f:
            self.data = contrast(csv.DictReader(f))

    def test_missing(self):
        self.assertFalse(any(r['product']=='Promethazine' and r['month']==34 for r in self.data))
        nd = [r for r in self.data if r['name']=='P-Aminophenol']
        self.assertEqual(len(nd), 6)
        self.assertTrue(all(r['gap'] is None for r in nd))

    def test_compound_c(self):
        c = [r for r in self.data if r['product']=='Ibuprofen' and r['month']==34 and r['name']=='Related C']
        self.assertEqual([(r['gap'],r['api_gap']) for r in c], [(0.01,0.22),(-0.035,0.46)])

    def test_screen(self):
        complete = [r for r in self.data if r['gap'] is not None]
        self.assertEqual(len(complete), 164)
        self.assertEqual([sum(abs(r['api_gap'])<=w for r in complete) for w in (.5,1,2)], [63,80,132])
