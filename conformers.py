"""Single illustrative conformers for the molecular viewer."""
import json
from rdkit import Chem
from rdkit.Chem import AllChem
from chemistry import structures
from analyze import ROOT


def embed(item):
    mol = Chem.AddHs(Chem.MolFromSmiles(item['SMILES']))
    settings = AllChem.ETKDGv3()
    settings.randomSeed = 42
    if AllChem.EmbedMolecule(mol, settings) != 0:
        raise ValueError(item['Title'])
    if AllChem.MMFFOptimizeMolecule(mol, maxIters=2000) != 0:
        raise ValueError(item['Title'])
    conf = mol.GetConformer()
    atoms = [[a.GetSymbol(), *[round(v, 4) for v in conf.GetAtomPosition(a.GetIdx())]]
             for a in mol.GetAtoms()]
    bonds = [[b.GetBeginAtomIdx(), b.GetEndAtomIdx()] for b in mol.GetBonds()]
    return dict(name=item['Title'], atoms=atoms, bonds=bonds)


if __name__ == '__main__':
    items = structures() + json.loads((ROOT / 'additional.json').read_text())
    models = {item['CID']: embed(item) for item in items}
    (ROOT / 'coordinates.js').write_text('const models = ' + json.dumps(models)
                                          + ';\n', encoding='utf-8')
