import {readdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
async function walk(dir){const out=[];for(const item of await readdir(dir,{withFileTypes:true})){const p=join(dir,item.name);if(item.isDirectory())out.push(...await walk(p));else if(/\.(?:js|css|html)$/.test(item.name))out.push(p)}return out}
const files=await walk('src'),patterns=[/from\s*['"]firebase(?:\/|['"])/,/import\s*\(\s*['"]firebase(?:\/|['"])/,/firebaseapp\.com|firebaseio\.com|firebasedatabase\.app/i],failures=[];
for(const file of files){const source=await readFile(file,'utf8');for(const pattern of patterns)if(pattern.test(source))failures.push(file+': '+pattern)}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}else console.log('Frontend source contains no Firebase SDK imports or service endpoints.');
