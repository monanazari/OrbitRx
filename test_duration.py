import unittest
from duration import build


class PanelTests(unittest.TestCase):
    def test_matched_panel(self):
        rows, summary = build()
        self.assertEqual(len(rows), 35)
        self.assertEqual(sum(bool(r['ground']) for r in rows), 32)
        self.assertEqual([r['n'] for r in summary], [3]*4 + [5]*4)
        self.assertEqual([r['excess'] for r in summary if r['day'] == 880], [2.9, 3.0])

    def test_no_imputation(self):
        rows, _ = build()
        self.assertTrue(all(not r['ground'] for r in rows if r['study'] == 'Wotring'))
