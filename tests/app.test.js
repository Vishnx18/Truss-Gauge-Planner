import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
test('bundled application controls, replay and download',async()=>{
  const html=readFileSync('dist/index.html','utf8');
  const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
  const {count,mode,noise,drop,message,save,rows}=fields;
  count.value='5';mode.value='optimal';noise.value='0.60';
  drop.replaceChildren=(...items)=>{drop.options=items;};
  let blob;
  runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
    document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},
    Option:class{constructor(text,value){this.value=value;}},Blob,structuredClone,
    URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
  });
  assert.match(message.textContent,/Distinct.*0.7332/);
  assert.equal(rows.innerHTML.match(/<tr>/g).length,4);
  mode.value='nominal';mode.onchange();
  assert.match(message.textContent,/Ambiguity.*0.5117/);
  drop.value='none';drop.onchange();
  assert.match(message.textContent,/Distinct/);
  noise.value=2;noise.oninput();assert.match(message.textContent,/Ambiguity/);
  count.value=4;count.oninput();save.onclick();
  assert.equal(JSON.parse(await blob.text()).design.layouts,1001);
});
