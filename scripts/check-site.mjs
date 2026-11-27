import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const base=resolve('website');
for(const file of ['app.js','lab.js'])execFileSync(process.execPath,['--check',join(base,file)]);
const html=readFileSync(join(base,'index.html'),'utf8');
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const path=match[1];if(/^(?:https?:|mailto:|#)/.test(path))continue;
 assert(existsSync(join(base,path)),`Missing local link: ${path}`);
}
for(const match of readFileSync(join(base,'style.css'),'utf8').matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g))assert(existsSync(join(base,match[1])),match[1]);
const app=readFileSync(join(base,'app.js'),'utf8');
for(const match of app.matchAll(/'([^'\n]+\.png)'/g))assert(existsSync(join(base,'assets',match[1])),match[1]);
assert(!html.includes('noindex'),'Public page must not retain draft noindex');
assert(html.includes('https://leeoppa84.github.io/portfolio/'),'Missing canonical URL');
assert(!app.includes('고대 야수왕'),'Use the confirmed content name 고대 맹수왕');
function scan(dir){for(const f of readdirSync(dir,{withFileTypes:true})){const path=join(dir,f.name);if(f.isDirectory())scan(path);else if(/\.(?:html|js|css|md|json)$/.test(f.name)){const text=readFileSync(path,'utf8');assert(!/C:[/\\]Users[/\\]/.test(text),`Local path in ${path}`);assert(!/01[016789][- .]?\d{3,4}[- .]?\d{4}/.test(text),`Private phone in ${path}`);}}}
scan(base);
console.log('Website syntax, assets, public metadata and text checks passed.');
