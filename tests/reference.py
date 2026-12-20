"""Independent dense compatibility assembly, explicit deletion and minimax LP."""
from itertools import combinations
import json
from pathlib import Path
from subprocess import check_output
import numpy as np
import scipy
from scipy.optimize import linprog

def read(name):
    return json.loads(Path('examples/'+name+'.json').read_text())

m,s=read('bridge'),read('study')
xyz=np.array(m['nodes'],float)
n=xyz.size
B=np.zeros((len(m['bars']),n))
ea=np.empty(len(B))
L=np.empty_like(ea)
for k,(i,j,t) in enumerate(m['bars']):
    v=xyz[j]-xyz[i]
    L[k]=np.linalg.norm(v)
    B[k,3*i:3*i+3]=-v/L[k]
    B[k,3*j:3*j+3]=v/L[k]
    mat=m['materials'][t]
    ea[k]=mat['E']*mat['area']
free=np.delete(np.arange(n),[3*i+j for i,j in m['fixed']])
A=B[:,free]
f=np.zeros(n)
for i,*load in m['loads']:
    f[3*i:3*i+3]+=load

def signature(stiffness):
    K=A.T@np.diag(stiffness/L)@A
    u=np.linalg.solve(K,f[free])
    return ((A@u)/L)[s['sites']]*1e6

base=signature(ea)
states=[base*0]
ids=[None]
for fault in s['faults']:
    for loss in s['loss']:
        stiffness=ea.copy()
        stiffness[fault]*=1-loss
        states.append(signature(stiffness)-base)
        ids.append(fault)
D=np.array([states[i]-states[j] for i,j in combinations(range(len(ids)),2) if ids[i]!=ids[j]])
js=json.loads(check_output(['node','src/cli.js']))
err=np.max(np.abs(np.array(states)-[r['values'] for r in js['states']]))
assert err<1e-8
def margin(layout):
    return np.ptp(D[:,layout],axis=1).min()/4

def brute(layout):
    return min(margin(sub) for sub in combinations(layout,len(layout)-1))

sweep=[]
for count in range(3,9):
    layouts=list(combinations(range(len(s['sites'])),count))
    margins={sub:margin(sub) for sub in combinations(range(len(s['sites'])),count-1)}
    scores=[(min(margins[t] for t in combinations(group,count-1)),margin(group)) for group in layouts]
    a=max(scores,key=lambda t:tuple(round(x,9) for x in t))
    b=max(scores,key=lambda t:tuple(round(x,9) for x in t[::-1]))
    sweep.append(dict(count=count,layouts=len(scores),robust=a[0],nominal=b[0],intact=a[1],best_intact=b[1]))
actual=json.loads(check_output(['node','--input-type=module','-e',"""
import {catalogue,plan} from './src/design.js';
import fs from 'node:fs';
const c=catalogue(...['bridge','study'].map(k=>JSON.parse(fs.readFileSync('examples/'+k+'.json'))));
console.log(JSON.stringify([3,4,5,6,7,8].map(n=>plan(c,n))))
"""]))
differences=[]
for row,result in zip(sweep,actual):
    assert row['layouts']==result['layouts']
    for name,key,key2 in [('optimal','robust','intact'),('nominal','nominal','best_intact')]:
        choice=result[name]
        differences.extend([abs(row[key]-choice['failed']['radius']),abs(row[key2]-choice['intact']['radius']),
                            abs(row[key]-brute(choice['set']))])
assert max(differences)<1e-8
# Minimize e subject to |difference - offset| <= 2e.
errors=[]
for design in ['optimal','nominal']:
    layout=js[design]['set']
    for sub in combinations(layout,len(layout)-1):
        M=np.tile([[1,-2],[-1,-2]],(len(sub),1))
        for d in D[:,sub]:
            res=linprog([0,1],A_ub=M,b_ub=np.column_stack([d,-d]).ravel(),
                        bounds=[(None,None),(0,None)],method='highs')
            assert res.success
            errors.append(abs(res.fun-np.ptp(d)/4))
assert max(errors)<1e-8
print(json.dumps(dict(numpy=np.__version__,scipy=scipy.__version__,states=len(states),pairs=len(D),
    strain_error_microstrain=err,layout_error_microstrain=max(differences),
    lp_count=len(errors),lp_error_microstrain=max(errors),sweep=sweep),indent=2))
