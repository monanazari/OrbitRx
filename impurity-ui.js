const get = id => document.getElementById(id);
const signed = x => x == null ? '—' : (x>0?'+':'')+x.toFixed(3);
function insert(id, values) {
  const row = get(id).insertRow();
  for (const v of values) row.insertCell().textContent=v;
}
for (const r of peaks.filter(r=>r.product==='Ibuprofen' && r.name==='Related C')) {
  insert('example',[r.month,r.arm,signed(r.api_gap),r.travel.toFixed(3),r.exposed.toFixed(3),signed(r.gap)]);
}
function update() {
  const product=get('drug').value;
  const rows=peaks.filter(r=>(product==='All'||r.product===product) &&
                            Math.abs(r.api_gap)<=Number(get('limit').value));
  const complete=rows.filter(r=>r.gap!=null);
  const arms=new Set(complete.map(r=>[r.product,r.month,r.arm].join('/')));
  const packages=new Set(complete.flatMap(r=>['A','B'].flatMap(letter=>
    [r.arm,'Travel'].map(arm=>[r.product,arm,letter].join('/')))));
  get('summary').textContent=complete.length+' complete peak contrasts across '+arms.size+
    ' product–visit–dose groups and '+packages.size+' distinct package codes. '+(rows.length-complete.length)+' incomplete contrasts.';
  const counts=[complete.filter(r=>r.gap>0).length,complete.filter(r=>r.gap===0).length,
                complete.filter(r=>r.gap<0).length];
  get('bars').replaceChildren();
  get('legend').replaceChildren();
  counts.forEach((n,i)=>{
    const color=['#ffbf78','#b6ccdf','#65e8c4'][i];
    const bar=document.createElement('div');
    bar.style.background=color;
    bar.style.width=100*n/(complete.length||1)+'%';
    get('bars').append(bar);
    const label=document.createElement('span');
    label.style.color=color;
    label.textContent=['Higher','Equal','Lower'][i]+' '+n+'   ';
    get('legend').append(label);
  });
  get('data').replaceChildren();
  for(const r of rows) insert('data',[r.product,r.month,r.arm,r.peak+' / '+r.name,
    signed(r.api_gap),r.travel_pair,r.exposed_pair,signed(r.gap)]);
}
get('drug').onchange=get('limit').onchange=update;
update();
