import {readFileSync} from 'node:fs';
import {catalogue,plan,witness} from './design.js';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
try{
  const cat=catalogue(read(process.argv[2]??'examples/bridge.json'),read(process.argv[3]??'examples/study.json'));
  const result=plan(cat);
  console.log(JSON.stringify({sites:cat.sites,states:cat.states,...result,
    replay:witness(cat,result.optimal),members:result.optimal.set.map(i=>cat.sites[i])}));
}catch(e){console.error(JSON.stringify({error:e.message}));process.exitCode=1;}
