import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=f=>readFileSync(f,'utf8');
const data=['bridge','study'].map(n=>'const '+n+'='+JSON.stringify(JSON.parse(read('examples/'+n+'.json')))+';');
const modules=['solver','design','app'].map(n=>read('src/'+n+'.js').replace(/^import .*;$/gm,'').replace(/^export /gm,''));
const html=read('src/index.html').replace('/*style*/',()=>read('src/style.css'))
 .replace('/*script*/',()=>[...data,...modules].join('\n'));
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',html);
