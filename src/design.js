import {solve} from './solver.js';

function requireInput(ok,message){
  if(!ok) throw new RangeError(message);
}
const valid=x=>Number.isFinite(x)&&Math.abs(x)<=1e9;
const list=(a,n)=>Array.isArray(a)&&a.length>0&&a.length<=n&&new Set(a).size===a.length;

/** @param {import('./solver.js').Model} model
 * @param {{sites:number[], faults:number[], loss:number[], count:number}} spec */
export function catalogue(model,{sites,faults,loss,count}){
  const base=solve(model);
  const ids=a=>a.every(i=>Number.isInteger(i)&&i>=0&&i<model.bars.length);
  requireInput(list(sites,16)&&ids(sites)&&list(faults,8)&&ids(faults),'Invalid member list');
  requireInput(list(loss,3)&&loss.every(x=>Number.isFinite(x)&&x>0&&x<1),'Invalid stiffness loss');
  const states=[];
  function add(id,fraction,result){
    const values=sites.map(i=>1e6*(result.members[i].strain-base.members[i].strain));
    requireInput(values.every(valid),'Strain outside numerical domain');
    states.push({id,fraction,values,residual:result.residual});
  }
  add(null,0,base);
  for(const id of faults) for(const fraction of loss){
    const copy=structuredClone(model),bar=copy.bars[id],mat=copy.materials[bar[2]];
    bar[2]=copy.materials.push({...mat,E:mat.E*(1-fraction)})-1;
    add(id,fraction,solve(copy));
  }
  const pairs=[];
  states.forEach((a,i)=>states.slice(0,i).forEach((b,j)=>{
    if(a.id!==b.id) pairs.push({i,j,d:a.values.map((v,k)=>v-b.values[k])});
  }));
  return {sites,states,pairs,count};
}

/** Two smallest and two largest values, including ties. */
export function bound(d,set,robust=true){
  let lo=Infinity,lo2=Infinity,hi=-Infinity,hi2=-Infinity,l,h;
  for(const k of set){
    const v=d[k];
    if(v<lo){lo2=lo;lo=v;l=k;} else if(v<lo2)lo2=v;
    if(v>hi){hi2=hi;hi=v;h=k;} else if(v>hi2)hi2=v;
  }
  if(!robust)return {radius:(hi-lo)/4,drop:null};
  return hi-lo2<=hi2-lo?{radius:(hi-lo2)/4,drop:l}:{radius:(hi2-lo)/4,drop:h};
}

export function worst(pairs,set,robust=true){
  let best={radius:Infinity};
  for(const {i,j,d} of pairs){
    const b=bound(d,set,robust);
    if(b.radius<best.radius)best={...b,i,j};
  }
  return best;
}

// Transitive nanomicrostrain ranking avoids solver-order tie reversals.
function better(x,y,a,b){
  const rank=v=>Math.round(v.radius*1e9);
  return rank(x)>rank(a)||(rank(x)===rank(a)&&rank(y)>rank(b));
}

export function plan(cat,count=cat.count){
  const {sites,pairs}=cat;
  requireInput(Number.isInteger(count)&&count>=3&&count<=sites.length,'Choose 3 to '+sites.length+' gauges');
  let layouts=0,optimal,nominal;
  const set=[];
  function visit(start){
    if(set.length===count){
      layouts++;
      const failed=worst(pairs,set),intact=worst(pairs,set,false);
      if(!optimal||better(failed,intact,optimal.failed,optimal.intact))
        optimal={set:[...set],failed,intact};
      if(!nominal||better(intact,failed,nominal.intact,nominal.failed))
        nominal={set:[...set],failed,intact};
      return;
    }
    for(let i=start;i<=sites.length-count+set.length;i++){
      set.push(i);visit(i+1);set.pop();
    }
  }
  visit(0);
  return {layouts,optimal,nominal};
}

/** Return all compatible catalogue states for active site indices. */
export function diagnose(cat,active,y,noise){
  requireInput(list(active,cat.sites.length)&&active.every(k=>Number.isInteger(k)&&k>=0&&k<cat.sites.length)
    &&Array.isArray(y)&&y.length===active.length&&y.every(valid)&&valid(noise)&&noise>=0,'Invalid readings');
  const result=[];
  cat.states.forEach(({values},i)=>{
    const r=active.map((k,t)=>y[t]-values[k]);
    const low=Math.max(...r)-noise,high=Math.min(...r)+noise;
    const tol=32*Number.EPSILON*Math.max(1,noise,...y.map(Math.abs),...r.map(Math.abs));
    if(low<=high+tol)result.push({i,offset:(low+high)/2});
  });
  return result;
}

export function witness(cat,layout,drop=layout.failed.drop){
  requireInput(drop===null||layout.set.includes(drop),'Unknown dropout');
  const active=layout.set.filter(k=>k!==drop);
  const {i,j,radius}=worst(cat.pairs,active,false);
  const a=active.map(k=>cat.states[i].values[k]),b=active.map(k=>cat.states[j].values[k]);
  const delta=a.map((x,k)=>x-b[k]);
  const shift=(Math.max(...delta)+Math.min(...delta))/2;
  const y=a.map((x,k)=>(x+b[k]+shift)/2);
  return {active,drop,i,j,radius,shift,a,b,y,possible:diagnose(cat,active,y,radius)};
}
