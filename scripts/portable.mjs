// A self-contained copy for reviewing locally without installing a development server.
// The ordinary dist build remains cacheable and is the preferred version to deploy.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const target = process.argv[2] || 'dist/Preview.html';
const mime = { '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.woff2':'font/woff2' };
let html=await readFile('dist/index.html','utf8');
const assetInfo = html.match(/<script [^>]*src="([^"]+\.js)"[^>]*><\/script>/);
const cssInfo = html.match(/<link [^>]*href="([^"]+\.css)"[^>]*>/);
if(!assetInfo || !cssInfo) throw Error('Missing JS or CSS bundle');
let js=await readFile(join('dist',assetInfo[1]),'utf8');
let styles=await readFile(join('dist',cssInfo[1]),'utf8');
html=html.replace(assetInfo[0],'').replace(cssInfo[0],'<style>'+styles+'</style>');
html=html.replace('</body>',()=>'<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script></body>');
for(const file of await readdir('public',{recursive:true})) {
  const ext = file.slice(file.lastIndexOf('.'));
  if(!mime[ext])continue;
  const url='/'+file.replaceAll('\\','/');
  if (!html.includes(url)) continue;
  const data='data:'+mime[ext]+';base64,'+(await readFile(join('public',file))).toString('base64');
  html=html.replaceAll(url,()=>data);
}
if(/(?:href|src)="\//.test(html)||html.includes('/studio/')) throw new Error('An asset still requires a web server');
await writeFile(target,html);
console.log('Self-contained page created.');
