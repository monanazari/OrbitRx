const get = id => document.getElementById(id);
const controls = ['temp', 'rh', 'dose', 'pack'];
const phase = () => get('phase').selectedIndex;
const fixedNote = get('refNote').textContent;
let settings, reference;
const pct = n => n.toFixed(2) + '%';

function chart(active, ref) {
  const x = t => 55 + 430 * t / 1095;
  const low = Math.min(90, Math.floor(Math.min(active[1095], ref[1095]) / 10) * 10);
  const y = v => 42 + (100-v) * 178 / (100-low);
  const label = (cx, cy, s) =>
    `<text x="${cx}" y="${cy}" fill="#cee7ff" font-size="15" text-anchor="middle">${s}</text>`;
  let svg = `<rect x="${x(210)}" y="32" width="${x(885)-x(210)}" height="188" fill="#192f49"/>`;
  for (let i=0;i<=5;i++) {
    const v=100-(100-low)*i/5;
    svg+=label(24,y(v)+5,v+'%')+`<path d="M55 ${y(v)} H485" stroke="#37506b"/>`;
  }
  [105,547.5,990].forEach((t,i)=>{svg+=label(x(t),20,Mars.phases[i])});
  for (const t of [0,210,885,1095]) svg+=label(x(t),246,t);
  for (const values of [active,ref]) {
    const points=values.map((v,t)=>x(t).toFixed(2)+','+y(v).toFixed(2)).join(' ');
    svg+=`<polyline points="${points}" fill="none" stroke="${values===active?'#65e8c4':'#ffbf78'}" stroke-width="3" stroke-dasharray="${values===active?'none':'6 5'}"/>`;
  }
  document.querySelector('svg').innerHTML=svg;
}

function update() {
  const s=settings[phase()];
  get('tempOut').value=s.temp+' °C';
  get('rhOut').value=s.rh+'%';
  get('doseOut').value=s.dose.toFixed(2)+' mGy/day';
  const active=Mars.run(settings), ref=Mars.run(reference);
  const diff=active.at(-1)-ref.at(-1);
  get('value').textContent=pct(active.at(-1));
  get('gap').textContent=(diff>0?'+':'')+diff.toFixed(2)+' percentage points vs reference';
  const dose=settings.reduce((total,s,i)=>total+s.dose*Mars.durations[i],0);
  get("beam").textContent="Explore radiation evidence · "+dose.toFixed(1)+" mGy simulated total";
  get("beam").href="radiation.html?"+settings.map((s,i)=>"rate"+i+"="+s.dose).join("&");
  chart(active,ref);
  document.querySelector('tbody').innerHTML=[210,885,1095].map((t,i)=>
    `<tr><td>${Mars.phases[i]}</td><td>${t}</td><td>${pct(active[t])}</td><td>${pct(ref[t])}</td></tr>`).join('');
}
function loadPhase() {
  for (const key of controls) get(key).value=settings[phase()][key];
  update();
}
for (const key of controls) get(key).oninput=()=>{
  settings[phase()][key]=key==='pack'?get(key).value:get(key).valueAsNumber;
  get('notice').textContent='';
  update();
};
get('phase').onchange=loadPhase;
get('all').onclick=()=>{
  settings=settings.map(()=>({...settings[phase()]}));
  get('notice').textContent='Applied to all three phases.';
  update();
};
get('pin').onclick=()=>{
  reference=settings.map(s=>({...s}));
  get('refNote').textContent='Pinned reference · '+reference.map((s,i)=>
    Mars.phases[i]+': '+s.temp+'°C, '+s.rh+'% RH, '+s.dose+' mGy/day, '+s.pack).join(' · ');
  update();
  get('notice').textContent='Reference pinned. Change one input to isolate its modeled effect.';
};
function reset() {
  reference=Mars.baseline();
  settings=Mars.baseline();
  settings[1]={temp:28,rh:60,dose:0.35,pack:'Bottle'};
  get('phase').selectedIndex=1;
  get('refNote').textContent=fixedNote;
  get('notice').textContent='';
  loadPhase();
}
get('reset').onclick=reset;
reset();

get('save').onclick=()=>{
  const active=Mars.run(settings), ref=Mars.run(reference);
  const fields=['temp_c','rh_pct','dose_mgy_per_day','pack','remaining_pct'];
  const lines=[['model','day','phase',...fields,...fields.map(f=>'reference_'+f)].join(',')];
  const values=(s,n)=>[s.temp,s.rh,s.dose,s.pack,n.toFixed(6)];
  active.forEach((v,t)=>{
    const i=t<=210?0:t<=885?1:2;
    lines.push(['synthetic_v1',t,t===0?'Initial':Mars.phases[i],
      ...values(settings[i],v),...values(reference[i],ref[t])].join(','));
  });
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='orbitrx-mars-synthetic-v1.csv';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
};
