const el = id => document.getElementById(id);
const inputs = [...document.querySelectorAll('input')];
const percent = n => n < 0.01 ? '<0.01%' : n.toFixed(2)+'%';
const format = n => n.toPrecision(4);
function append(body, cells) {
  const row = body.insertRow();
  for (const value of cells) row.insertCell().textContent=value;
}
function plot(trace,alt) {
  const x = t=>48+t*404/1095, y=v=>207-v*1.86;
  const text=(a,b,s)=>`<text x="${a}" y="${b}" font-size="15" fill="#cee7ff" text-anchor="middle">${s}</text>`;
  let svg=`<rect x="${x(210)}" y="21" width="${x(885)-x(210)}" height="186" fill="#193853"/>`;
  for (const n of [0,25,50,75,100]) svg+=text(21,y(n)+5,n+'%')+`<path d="M48 ${y(n)} H452" stroke="#45607a"/>`;
  for (const d of [0,210,885,1095]) svg+=text(x(d),231,d);
  for(const series of [trace,alt].filter(Boolean)){
    const pts=series.map((v,d)=>x(d).toFixed(2)+','+y(v).toFixed(2));
    svg+=`<polyline points="${pts.join(' ')}" fill="none" stroke-width="3" stroke="${series===trace?'#65e8c4':'#ffbf78'}" stroke-dasharray="${series===trace?'none':'6 5'}"/>`;
  }
  document.querySelector('svg').innerHTML=svg;
}
function update() {
  const ph=el('ph').value, model=thermalFits[ph];
  const temps=inputs.map(i=>i.valueAsNumber);
  document.querySelectorAll('output').forEach((out,i)=>out.value=temps[i]+'°C');
  const trace=Thermal.run(model,temps);
  const alt=ph==='4.5'?Thermal.run(Thermal.constrained(model),temps):null;
  el('end').textContent=percent(trace.at(-1));
  el('compare').textContent=alt?'Dashed · fixed published Ea: '+percent(alt.at(-1)):'';
  plot(trace,alt);
  el('warning').textContent=(temps.some(t=>t<40)?
    'Temperature extrapolation: all settings below 40°C fall outside the measured 40–80°C range. ':
    '40°C is the lowest experimental temperature. ')+'The 1,095-day duration is an unvalidated extrapolation in every scenario.';
  el('phases').replaceChildren();
  [210,885,1095].forEach((d,i)=>append(el('phases'),[d,temps[i]+'°C',format(Thermal.rate(model,temps[i])),percent(trace[d])]));
  el('params').textContent='Ea = '+model.ea.toFixed(2)+' kJ/mol · ln A (daily units) = '+model.lnA.toFixed(3)+' · R² = '+model.r2.toFixed(5);
  el('checks').replaceChildren();
  for (const r of model.checks) append(el('checks'),[r.temp,r.observed,format(r.fitted),format(r.held),r.error_pct.toFixed(1)+'%']);
  el('audit').textContent=alt?'At pH 4.5 the authors report 116.3 kJ/mol. Our fit to the printed table gives 120.64 kJ/mol. The discrepancy is unresolved. The dashed curve shows sensitivity to this choice.':'Only the refit is shown for this pH.';
  el('save').onclick=()=>{
    const lines=['source,ph,day,temp_c,rate_per_day,remaining_pct,fixed_ea_pct,temp_extrapolated,duration_unvalidated'];
    trace.forEach((v,d)=>{
      const t=temps[d<=210?0:d<=885?1:2];
      lines.push(['PMC2689356_Table_I_refit',ph,d,t,Thermal.rate(model,t),v,alt?alt[d]:'',t<40,true].join(','));
    });
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv'}));
    link.download='orbitrx-thermal-ph'+ph+'.csv';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  };
}
inputs.forEach(i=>i.oninput=update);
el('ph').onchange=update;
el('edge').onclick=()=>{inputs.forEach(i=>i.value=40);update()};
el('reset').onclick=()=>{inputs.forEach(i=>i.value=i.defaultValue);el('ph').value='4.5';update()};
update();
