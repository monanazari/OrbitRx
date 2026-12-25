import unittest
from external_check import edge, frozen


class ExternalTests(unittest.TestCase):
    def test_internal(self):
        for model in frozen().values():
            self.assertAlmostEqual(edge(model)[1], model['checks'][0]['held'])

    def test_exclusion(self):
        model = frozen()['4.5']
        original = edge(model)
        model['checks'][0]['observed'] *= 2
        updated = edge(model)
        self.assertEqual(original[1], updated[1])
        self.assertNotEqual(original[2], updated[2])
