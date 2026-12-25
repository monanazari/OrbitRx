const byId = id => document.getElementById(id);
function graph() {
  const key = byId('metric').value;
  const x = day => 48 + 370 * (day - 13) / 867;
  const y = v => 197 - v * (key === 'excess' ? 44 : 11);
  const label = (cx, cy, value) =>
    `<text x="${cx}" y="${cy}" fill="#cee7ff" font-size="16" text-anchor="middle">${value}</text>`;
  let svg = '';
  for (let i=0; i<=4; i++) {
    const v = i * (key === 'excess' ? 1 : 4);
    svg += label(18, y(v)+5, v) + `<path d="M38 ${y(v)} H433" stroke="#37506b"/>`;
  }
  const a = panel.summary.slice(0,4), b = panel.summary.slice(4);
  byId('medians').innerHTML = a.map((r,i) => {
    svg += label(x(r.day), 228, r.day);
    return `<tr><td>${r.day}</td><td>${r[key]}</td><td>${b[i][key]}</td></tr>`;
  }).join('');
  for (const series of [b,a]) {
    const color = series === a ? '#65e8c4' : '#ffbf78';
    const points = series.map(r => [x(r.day), y(r[key])]);
    svg += `<polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="${series===a?'none':'6 5'}"/>`;
    for (const [cx,cy] of points) svg += series===a
      ? `<circle cx="${cx}" cy="${cy}" r="5" fill="${color}"/>`
      : `<path d="M${cx} ${cy-8}l8 8 -8 8 -8 -8Z" fill="${color}"/>`;
  }
  document.querySelector('svg').innerHTML = svg;
}
byId('metric').onchange = graph;
graph();

const products = new Map([
  [4927,'Promethazine suppository'],[31307,'Triamcinolone cream'],
  [6436,'Triamcinolone cream'],[135398513,'Acyclovir tablet'],
  [2764,'Ciprofloxacin tablet'],[5826,'Dextroamphetamine tablet'],
  [5819,'Levothyroxine tablet'],[4173,'Metronidazole tablet'],
  [5215,'Silver sulfadiazine cream'],[2244,'Aspirin tablet'],
  [1983,'Acetaminophen tablet'],[3672,'Ibuprofen tablet']
]);
const picker = byId('product');
for (const [cid,name] of products) {
  const row = panel.rows.find(r => r.product===name);
  picker.add(new Option(name + (cid===6436?' (alternate)':'') + ' · ' + row.study, cid));
}
const requested = Number(new URLSearchParams(location.search).get('cid'));
if (products.has(requested)) picker.value = requested;
const show = createViewer(document.querySelector('canvas'));
function selectProduct() {
  const cid = Number(picker.value);
  const rows = panel.rows.filter(r => r.product===products.get(cid));
  const note = {5215:'Ligand only. Silver is omitted.',6436:'Hypothetical derivative only.',
    31307:'Cream derivative unresolved.',3672:'One illustrative stereoisomer.'};
  byId('modelInfo').innerHTML = `<p><a href="https://pubchem.ncbi.nlm.nih.gov/compound/${cid}">${models[cid].name} · CID ${cid}</a> ${note[cid] || ''}</p>`;
  byId('context').textContent = rows[0].package + ' · ' + rows[0].source +
    (rows.length===1 ? '. Flight-only snapshot after storage. Excluded from paired trends.' : '. Reported ± terms shown as published.');
  byId('readings').innerHTML = rows.map(r => {
    const value = k => r[k] ? r[k] + (r[k+'_pm']?' ± '+r[k+'_pm']:'') : 'Unavailable';
    return `<tr><td>${r.days}</td><td>${value('flight')}</td><td>${value('ground')}</td></tr>`;
  }).join('');
  show(models[cid]);
}
picker.onchange = selectProduct;
selectProduct();
