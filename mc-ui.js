const get = id => document.getElementById(id);
const fmt = v => v < 0.01 ? v.toExponential(2) : v.toFixed(2);
function add(id, cells) {
  const row = get(id).insertRow();
  for (const cell of cells) row.insertCell().textContent=cell;
}
function chart(rows) {
  const x = t=>46+404*t/1095, y=v=>210-1.86*v;
  const text=(x,y,v)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#cee7ff" font-size="15">${v}</text>`;
  let svg='';
  for (const v of [0,25,50,75,100]) svg+=text(21,y(v)+5,v+'%')+`<path d="M46 ${y(v)} H450" stroke="#45607a"/>`;
  for (const d of [0,210,885,1095]) svg+=text(x(d),238,d);
  const pts=i=>rows.map(r=>x(r[0])+','+y(r[i]));
  svg+=`<polygon points="${pts(1).concat(pts(3).reverse()).join(' ')}" fill="#65e8c4" opacity=".22"/>
  <polyline points="${pts(2).join(' ')}" stroke="#65e8c4" stroke-width="3" fill="none"/>`;
  document.querySelector('svg').innerHTML=svg;
}
function update() {
  const ph=get('ph').value, width=get('width').value;
  const {curve,scores,fit}=simulations[ph][width];
  const repeat=repeatScores[ph][width];
  const [,low,mid,high]=curve.at(-1);
  get('end').textContent=fmt(mid)+'%';
  get('interval').textContent='P05–P95: '+fmt(low)+'% to '+fmt(high)+'%';
  chart(curve);
  get('phases').replaceChildren();
  [210,885,1095].forEach((d,i)=>add('phases', [['Outbound','Surface','Return'][i],d,
    ...curve.find(r=>r[0]===d).slice(1).map(fmt)]));
  const order=Object.keys(scores).sort((a,b)=>scores[b]-scores[a]);
  get('bars').replaceChildren();
  get('check').replaceChildren();
  for (const k of order) {
    get('bars').insertAdjacentHTML('beforeend',`<div class="row"><span>${k}</span><strong>${scores[k].toFixed(3)}</strong></div>
      <div class="track"><div style="width:${100*scores[k]}%"></div></div>`);
    add('check',[k,scores[k].toFixed(3),repeat[k].toFixed(3)]);
  }
  const unstable=order.some(k=>Math.abs(scores[k]-repeat[k])>.05 || repeat[k]>1 || scores[k]>1);
  get('alert').textContent=unstable?
    'Unstable estimate: the seeds differ by more than 0.05 or an estimate exceeds one. Rare simulated outcomes can dominate variance. Interpret ranks cautiously.':
    'Largest estimated influence in this scenario: '+order[0]+'. Change the offset range to test how robust this ranking is.';
  get('params').textContent='Activation energy: '+fit.ea.toFixed(2)+' kJ/mol (SE '+fit.se_ea.toFixed(2)+'). The log-rate pivot is '+(1/fit.pivot-273.15).toFixed(1)+'°C. Centering separates slope and level uncertainty.';
}
get('ph').onchange=get('width').onchange=update;
update();
