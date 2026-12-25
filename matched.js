const el = id => document.getElementById(id);
const colors = ['#65e8c4','#ffbf78'];
let series;
function table() {
  const rows = series[el('arm').selectedIndex];
  const first = rows[0];
  el('time').textContent = first.time_unit;
  el('caption').textContent = 'Content as % of ' + (first.denominator === 'label' ? 'label strength' : 'initial concentration');
  el('ref').textContent = first.reference;
  el('alt').textContent = first.alternative;
  const body = document.querySelector('tbody');
  body.replaceChildren();
  for (const r of rows) {
    const row = body.insertRow();
    for (const v of [r.time, r.reference_pct, r.alternative_pct, r.gap_pp.toFixed(1)]) row.insertCell().textContent = v;
  }
}
function refresh() {
  const id = el('drug').value;
  const integrity = id === 'PMC7467217';
  const labels = integrity ? ['25°C / 60% RH','40°C / 75% RH'] : ['Unit dose','Pharmacy blister'];
  const rows = matches.filter(r => r.study === id);
  series = labels.map((name,i) => rows.filter(r =>
    integrity ? r.temp_c === ['25','40'][i] : r.alternative === name));
  el('arm').replaceChildren(...labels.map(name => new Option(name)));
  el('design').textContent = integrity
    ? 'Lot E0571 · Intact versus damaged blister. Each environment has its own matched comparison.'
    : 'Lot 205749 · Original blister versus two alternatives at 25°C. Relative humidity was not specified for this comparison.';
  el('source').href = integrity ? 'https://doi.org/10.1371/journal.pone.0238628.s002' : 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4350494/#T1';
  const [a,b] = series.map(s => s.at(-1).gap_pp);
  el('headline').textContent = (integrity ? 'Month 6' : 'Day 120') + ' · ' + a.toFixed(1) + ' vs ' + b.toFixed(1) + ' pp';
  el('unit').textContent = integrity ? 'Intact minus damaged · percentage points of label strength' : 'Original minus alternative · percentage points of initial concentration';
  el('finding').textContent = integrity
    ? 'The six-month integrity gap was ' + (b-a).toFixed(1) + ' pp larger under hotter, more humid conditions. Temperature and humidity changed together. Damage is different from changing packaging material.'
    : 'The final readings were close, but earlier differences varied in direction. Endpoint similarity alone cannot establish equivalence.';
  el('limits').textContent = integrity
    ? 'The shared baseline is displayed for both arms. One batch cannot establish a general effect.'
    : 'The table uses observed percentages from Table 1, not fitted estimates. No missing sampling days were filled in.';
  el('legend').innerHTML = labels.map((l,i)=>`<span style="color:${colors[i]}">${i?'◆':'●'} ${l}</span>`).join(' &nbsp; ');
  const x = t => 48 + 397*t/(integrity?6:120);
  const y = v => integrity ? 201-4.4*v : 118-19*v;
  const text = (cx,cy,v)=>`<text x="${cx}" y="${cy}" text-anchor="middle" fill="#cee7ff" font-size="16">${v}</text>`;
  let svg = text(245,254,integrity?'Months':'Days');
  for (const tick of integrity?[0,10,20,30,40]:[-4,-2,0,2,4]) {
    svg+=text(21,y(tick)+5,tick)+`<path d="M43 ${y(tick)} H456" stroke="${tick?'#37506b':'#95b3cb'}"/>`;
  }
  for(const t of integrity?[0,1,2,3,4,5,6]:[0,30,60,90,120]) svg+=text(x(t),228,t);
  series.forEach((s,i)=>{
    const pts=s.map(r=>[x(r.time),y(r.gap_pp)]);
    svg+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${colors[i]}" stroke-width="2" stroke-dasharray="${i?'6 4':'none'}"/>`;
    for(const [cx,cy] of pts) svg+=i
      ? `<path d="M${cx} ${cy-5}l5 5 -5 5 -5 -5Z" fill="${colors[i]}"/>`
      : `<circle cx="${cx}" cy="${cy}" r="4" fill="${colors[i]}"/>`;
  });
  document.querySelector('svg').innerHTML = svg;
  table();
}
el('arm').onchange = table;
el('drug').onchange = refresh;
refresh();
