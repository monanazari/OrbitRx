const get = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const rates = Mars.phases.map((name,i)=>{
  const key = 'rate'+i;
  const label = document.createElement('label');
  label.htmlFor=key;
  label.textContent=name+' · '+Mars.durations[i]+' days';
  label.append(document.createElement('output'));
  const input=document.createElement('input');
  Object.assign(input,{id:key,type:'range',min:0,max:2,step:0.05,value:query.get(key) || 0.2});
  input.oninput=update;
  get('rates').append(label,input);
  return input;
});
function update(){
  const dose=rates.reduce((sum,input,i)=>{
    const rate=input.valueAsNumber;
    input.previousElementSibling.querySelector('output').value=rate.toFixed(2);
    return sum+rate*Mars.durations[i];
  },0)/1000;
  get('total').textContent=dose.toFixed(4)+' Gy';
  get('context').textContent='Dose magnitude only: '+(dose/0.5).toFixed(2)+' × the 0.5 Gy target and '+dose.toFixed(2)+' × the 1 Gy target.';
}
function draw(){
  const product=get('drug').value;
  get('flag').textContent=product==='Amoxicillin' ?
    'Date caveat: the source labels the middle row 2019 but lists a 2018 assay date. Month 18 is a nominal visit only.' : '';
  const rows=beamData.filter(r=>r.product===product);
  get('means').replaceChildren();
  get('gaps').replaceChildren();
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#cee7ff" font-size="16">${s}</text>`;
  let svg='';
  for(const v of [-5,-2.5,0,2.5,5]){
    const y=114-19*v;
    svg+=text(21,y+5,v)+`<path d="M46 ${y} H440" stroke="${v?'#37506b':'#cee7ff'}"/>`;
  }
  rows.forEach((r,i)=>{
    const x=111+130*i;
    svg+=text(x,237,r.month+' mo');
    [r.gap500,r.gap1000].forEach((v,j)=>{
      svg+=`<rect x="${x-39+41*j}" y="${114-Math.max(0,19*v)}" width="37" height="${19*Math.abs(v)}" fill="${j?'#ffbf78':'#65e8c4'}"/>`;
    });
    for(const [id,values] of [['means',[r.jsc,r.travel,r.low,r.high]],['gaps',[r.gap500,r.gap1000]]]){
      const row=get(id).insertRow();
      row.insertCell().textContent=r.month;
      values.forEach(v=>row.insertCell().textContent=v.toFixed(3));
    }
  });
  document.querySelector('svg').innerHTML=svg;
}
get('drug').onchange=draw;
update();
draw();
