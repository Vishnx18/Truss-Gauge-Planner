import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {catalogue,plan,diagnose,bound,witness,worst} from '../src/design.js';
const read=n=>JSON.parse(readFileSync('examples/'+n+'.json'));
const m=read('bridge'),s=read('study'),c=catalogue(m,s),p=plan(c);
test('all 4-channel integer contrasts including tied extrema',()=>{
  for(let i=0;i<625;i++){
    const d=[0,1,2,3].map(k=>Math.floor(i/5**k)%5-2);
    const expected=Math.min(...d.map((_,k)=>{
      const a=d.filter((_,j)=>k!==j);
      return (Math.max(...a)-Math.min(...a))/4;
    }));
    assert.equal(bound(d,[0,1,2,3]).radius,expected);
  }
});
test('common bias removes absolute level',()=>{
  assert.equal(bound([7,7,7],[0,1,2]).radius,0);
  assert.equal(bound([1,4,9],[0,1,2],false).radius,2);
});
test('one axial bar solves PL/EA',()=>{
  const bar={nodes:[[0,0,0],[2,0,0]],bars:[[0,1,0]],materials:[{E:2e11,area:.001,yield:2e8}],
    fixed:[[0,0],[0,1],[0,2],[1,1],[1,2]],loads:[[1,10000,0,0]]};
  const a=catalogue(bar,{sites:[0],faults:[0],loss:[.5]});
  assert.equal(a.states[1].values[0],50);
});
test('FE immutability and equilibrium',()=>{
  assert.deepEqual(m,read('bridge'));
  assert.ok(c.states.every(x=>x.residual<1e-6));
  assert.equal(c.pairs.length,72);
});
test('layout regression',()=>{
  assert.equal(p.layouts,2002);
  assert.ok(Math.abs(p.optimal.failed.radius-.73317517416)<1e-8);
  assert.ok(p.optimal.failed.radius>p.nominal.failed.radius);
  assert.ok(p.nominal.intact.radius>=p.optimal.intact.radius);
});
test('resolve near ties by secondary score',()=>{
  const z=plan(c,6);
  assert.ok(z.optimal.intact.radius>4.19);
});
test('every returned worst case admits both explanations only at the boundary or above',()=>{
  for(let n=3;n<=8;n++){
    const q=plan(c,n);
    for(const layout of [q.optimal,q.nominal]){
      for(const drop of [null,...layout.set]){
        const w=witness(c,layout,drop);
        for(const t of [w.i,w.j])assert.ok(w.possible.some(r=>r.i===t));
        assert.ok(diagnose(c,w.active,w.y,w.radius*.999).length<2||
          new Set(diagnose(c,w.active,w.y,w.radius*.999).map(r=>c.states[r.i].id)).size===1);
        assert.ok(w.radius>=layout.failed.radius-1e-10);
      }
    }
  }
});
test('unknown offset leaves unique fault location below radius',()=>{
  for(const state of c.states) for(const d of p.optimal.set){
    const active=p.optimal.set.filter(k=>k!==d);
    const y=active.map((k,j)=>state.values[k]+222+(j%2?.7:-.7));
    const matches=diagnose(c,active,y,.7);
    assert.deepEqual([...new Set(matches.map(r=>c.states[r.i].id))],[state.id]);
  }
});
test('load scales the threshold',()=>{
  const x=structuredClone(m);
  x.loads.forEach(f=>f[3]*=2);
  assert.ok(Math.abs(plan(catalogue(x,s)).optimal.failed.radius-2*p.optimal.failed.radius)<1e-9);
});
for(const [k,v] of Object.entries({sites:[1,1],faults:[800],loss:[1],count:2}))
  test('reject '+k,()=>assert.throws(()=>plan(catalogue(m,{...s,[k]:v})),RangeError));
test('reject mechanism and nonfinite readings',()=>{
  assert.throws(()=>catalogue({...m,fixed:[]},s));
  assert.throws(()=>diagnose(c,[0],[NaN],1));
  assert.throws(()=>diagnose(c,[0],[0],-1));
  assert.throws(()=>witness(c,p.optimal,-1));
});
test('CLI repeatability',()=>{
  const run=()=>execFileSync(process.execPath,['src/cli.js'],{encoding:'utf8'});
  const output=run();
  assert.equal(run(),output);
  assert.deepEqual(JSON.parse(output).members,[6,23,35,44,52]);
});
