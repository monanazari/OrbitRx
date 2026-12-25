import csv
import unittest
from radiation import ROOT, compare


class BeamTests(unittest.TestCase):
    def setUp(self):
        with (ROOT / 'irradiation.csv').open() as f:
            self.rows = list(csv.DictReader(f))

    def test_cells(self):
        self.assertEqual(len(set(r['source_cell'] for r in self.rows)), 96)
        self.assertEqual(len(compare(self.rows)), 12)

    def test_control_and_sign(self):
        ibu = [r for r in compare(self.rows) if r['product'] == 'Ibuprofen']
        self.assertEqual([r['gap1000'] for r in ibu], [-1.175, -4.03, 0.46])
        self.assertEqual(ibu[-1]['travel'], 97.385)

    def test_missing_package(self):
        with self.assertRaises(ValueError):
            compare(self.rows[1:])
