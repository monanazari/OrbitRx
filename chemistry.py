"""Reference structures for exploring associations, not product identification."""
import json
from rdkit import Chem
from rdkit.Chem import Crippen, Descriptors, rdMolDescriptors, Draw
from analyze import ROOT, export


def descriptors(item):
    mol = Chem.MolFromSmiles(item['SMILES'])
    if mol is None:
        raise ValueError(item['Title'])
    return dict(name=item['Title'], cid=item['CID'], mw=Descriptors.MolWt(mol),
                clogp=Crippen.MolLogP(mol), tpsa=rdMolDescriptors.CalcTPSA(mol),
                hbd=rdMolDescriptors.CalcNumHBD(mol),
                hba=rdMolDescriptors.CalcNumHBA(mol))


def structures():
    return json.loads((ROOT / 'compounds.json').read_text(encoding='utf-8'))


if __name__ == '__main__':
    items = structures()
    export('descriptors.csv', [descriptors(item) for item in items])
    for item in items:
        mol = Chem.MolFromSmiles(item['SMILES'])
        svg = Draw.MolsToGridImage([mol], molsPerRow=1, subImgSize=(360, 220),
                                   useSVG=True)
        (ROOT / f"cid-{item['CID']}.svg").write_text(svg, encoding='utf-8')
