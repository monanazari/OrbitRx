const get = id => document.getElementById(id);
const fmt = value => Number(value.toFixed(2));

function draw() {
  const key = get('feature').value;
  const outcome = get('outcome').value;
  const cream = Number(get('cream').value);
  const score = study.results.find(r =>
    r.cream === cream && r.outcome === outcome && r.descriptor === key);
  get('score').textContent = 'Spearman ρ = ' + fmt(score.rho) + ' · n = 4';
  get('range').textContent = 'Omit one product: ρ ranges from ' +
    fmt(score.omit_min) + ' to ' + fmt(score.omit_max) + '.';
  const molecules = study.outcomes.map(row => {
    const cid = study.mapping[row.formulation];
    return study.molecules[cid === 31307 ? cream : cid];
  });
  const values = molecules.map(m => m[key]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const x = value => 68 + 320 * (value - min) / (max - min);
  const y = value => 242 - value * (outcome === 'flight' ? 11 : 22);
  const label = (cx, cy, s) =>
    `<text x="${cx}" y="${cy}" fill="#cee7ff" font-size="16" text-anchor="middle">${s}</text>`;
  let svg = '';
  for (let i = 0; i <= 4; i++) {
    const v = i * (outcome === 'flight' ? 5 : 2.5);
    svg += label(22, y(v)+5, v) + `<path d="M45 ${y(v)} H445" stroke="#37506b"/>`;
  }
  for (const v of [min, (min + max)/2, max]) svg += label(x(v), 270, fmt(v));
  get('cards').innerHTML = study.outcomes.map((row, i) => {
    const mol = molecules[i];
    const cx = x(mol[key]);
    const cy = y(row[outcome]);
    const low = fmt(row[outcome + '_low']);
    const high = fmt(row[outcome + '_high']);
    svg += `<path d="M${cx} ${y(low)} V${y(high)}" stroke="#ffbf78" stroke-width="4"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#65e8c4"/>` + label(cx+16, cy+5, i+1);
    return `<article><img src="cid-${mol.cid}.svg" alt="${mol.name} structure">
      <a href="evidence.html?cid=${mol.cid}#viewer">Rotate in 3D</a><br><strong>${i+1}. ${row.formulation}</strong><br>
      <a href="https://pubchem.ncbi.nlm.nih.gov/compound/${mol.cid}">${mol.name} · CID ${mol.cid}</a>
      <p>${get('feature').selectedOptions[0].text}: ${fmt(mol[key])}</p>
      ${get('outcome').selectedOptions[0].text}: ${fmt(row[outcome])} pp<br>
      <small>Scenario range: ${low} to ${high} pp</small></article>`;
  }).join('');
  document.querySelector('svg').innerHTML = svg;
}

document.querySelectorAll('select').forEach(input => input.addEventListener('change', draw));
draw();
