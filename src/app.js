const el=id=>document.getElementById(id);
const fmt=x=>x.toFixed(4);
let cat,design,report;
function draw(layout,drop){
  const xy=bridge.nodes.map(([x,y,z])=>[63+49*x+36*y,217-53*z-31*y-6*x]);
  const selected=layout.set.map(i=>cat.sites[i]);
  const lines=[],labels=[];
  bridge.bars.forEach(([a,b],i)=>{
    const [x,y]=xy[a],[u,v]=xy[b],k=cat.sites.indexOf(i);
    const on=selected.includes(i),lost=k===drop,color=lost?'#ffab68':on?'#62efcc':'#597185';
    const line='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+(on?5:1.3)+'"/>';
    if(on)labels.push(line);else lines.push(line);
    if(k<0)return;
    const X=(x+u)/2,Y=(y+v)/2;
    labels.push('<g transform="translate('+X+' '+Y+')"><title>Member '+i+'</title><circle r="'+(on?17:5)+'" fill="#10293b" stroke="'+(on?color:'#bbccda')+'" stroke-width="2"/>'+
      (on?'<text fill="'+color+'" font-size="16" font-weight="700" y="5" text-anchor="middle">'+(lost?'×':i)+'</text>':'')+'</g>');
  });
  el('map').innerHTML=lines.join('')+labels.join('');
}
function render(reset=false){
  const layout=design[el('mode').value];
  if(reset){
    el('drop').replaceChildren(new Option('None','none'),...layout.set.map(k=>
      new Option('M'+cat.sites[k]+(k===layout.failed.drop?' · worst':''),String(k))));
    el('drop').value=String(layout.failed.drop);
  }
  const drop=el('drop').value==='none'?null:Number(el('drop').value);
  const w=witness(cat,layout,drop),noise=Number(el('noise').value);
  report={spec:{...study,count:layout.set.length},sites:cat.sites,states:cat.states,design,
    mode:el('mode').value,noise,replay:w};
  el('num').value=layout.set.length;
  el('eps').value=noise.toFixed(2)+' µε';
  el('message').className=noise<w.radius?'':'warn';
  el('message').textContent=(noise<w.radius?'Distinct locations':'Ambiguity possible')+
    ' at ±'+noise.toFixed(2)+' µε · Selected outage threshold '+fmt(w.radius)+' µε';
  el('layout').textContent=layout.set.map(k=>'M'+cat.sites[k]).join('  ·  ');
  draw(layout,drop);
  const a=design.optimal.failed.radius,b=design.nominal.failed.radius;
  el('chart').innerHTML=[['Allow one failure',a],['Optimize intact',b]].map(([name,v])=>
    name+'<strong>'+fmt(v)+'</strong><i><div style="width:'+100*v/Math.max(a,b)+'%"></div></i>').join('');
  el('summary').textContent='Selected design with every gauge active: '+fmt(layout.intact.radius)+' µε. Higher thresholds resist more noise.';
  el('work').textContent=design.layouts.toLocaleString('en-US')+' layouts × '+cat.pairs.length+' cross-location pairs. One known dropout at a time.';
  const label=i=>cat.states[i].id===null?'Healthy':'M'+cat.states[i].id+' · '+100*cat.states[i].fraction+'% loss';
  el('pair').textContent='A: '+label(w.i)+'   /   B: '+label(w.j);
  el('help').textContent='At the threshold, both states explain the same readings. Add '+fmt(w.shift)+' µε to every B channel. The midpoint needs equal absolute error under either explanation. Values rounded for display.';
  el('rows').innerHTML=w.active.map((k,t)=>'<tr><td>M'+cat.sites[k]+'</td>'+
    [w.a[t],w.b[t]+w.shift,w.y[t],Math.abs(w.a[t]-w.y[t])].map(x=>'<td>'+fmt(x)+'</td>').join('')+'</tr>').join('');
}
function update(replan,reset){
  try{
    if(replan)design=plan(cat,Number(el('count').value));
    render(reset);el('save').disabled=false;
  }catch(e){el('message').textContent=e.message;el('save').disabled=true;}
}
el('save').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
  link.download='gauge-study.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
el('count').oninput=()=>update(true,true);
el('mode').onchange=()=>update(false,true);
el('drop').onchange=el('noise').oninput=()=>update(false,false);
cat=catalogue(bridge,study);update(true,true);
