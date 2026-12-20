import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {cpus} from 'node:os';
import {catalogue,plan,worst} from '../src/design.js';
const mode=process.argv[2];
if(!mode){
  const run=m=>JSON.parse(execFileSync(process.execPath,['benchmarks/run.js',m]));
  const fast=run('extrema'),slow=run('delete');
  if(Math.abs(fast.radius-slow.radius)>1e-10)throw Error('Disagreement');
  console.log(JSON.stringify({cpu:cpus()[0].model,platform:process.platform,node:process.version,
    warmups:4,trials:15,extrema:fast,delete:slow,ratio:slow.median_ms/fast.median_ms},null,2));
}else{
  const read=n=>JSON.parse(readFileSync('examples/'+n+'.json'));
  const cat=catalogue(read('bridge'),read('study'));
  function brute(){
    let best=0;
    function search(indices,start){
      if(indices.length===cat.count){
        const min=Math.min(...indices.map(k=>worst(cat.pairs,indices.filter(t=>t!==k),false).radius));
        best=Math.max(min,best);return;
      }
      for(let i=start;i<cat.sites.length;i++)search([...indices,i],i+1);
    }
    search([],0);return best;
  }
  const times=[];
  let radius;
  for(let i=-4;i<15;i++){
    const start=performance.now();
    radius=mode==='delete'?brute():plan(cat).optimal.failed.radius;
    if(i>=0)times.push(performance.now()-start);
  }
  times.sort((a,b)=>a-b);
  console.log(JSON.stringify({radius,median_ms:times[7],min_ms:times[0],max_ms:times[14],
    peak_RSS_KiB:process.resourceUsage().maxRSS}));
}
