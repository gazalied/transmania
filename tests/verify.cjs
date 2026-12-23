const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../dist');
const read=p=>fs.readFileSync(path.resolve(root,p),'utf8');
const data=JSON.parse(read('data/manifest.json')).flatMap(p=>JSON.parse(read(p)));
assert.equal(data.length,237);
assert.equal(crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex'),'9ce908a6ca23390b759edfb18f805ed0281c9ab28219c600b6bb92a90dc12b07');
const counts={brt:0,antar:0,non:0,jak:0};
for(const route of data){
  counts[route.category]++; assert.equal(route.ends.length,2);
  assert(route.ends.every(e=>typeof e.name==='string'&&Number.isFinite(e.lat)&&Number.isFinite(e.lon)));
  assert(route.shapes.length && route.shapes.every(s=>s.length>=2&&s.every(p=>p.length===2&&p.every(Number.isFinite))));
  assert.match(route.color,/^#[0-9a-f]{6}$/i);
}
assert.deepEqual(counts,{brt:14,antar:17,non:108,jak:98});
const html=read('index.html');
for(const [,asset] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(!asset.startsWith('https:')) assert(fs.existsSync(path.resolve(root,asset)),asset);
}
for(const p of ['vendor/leaflet/leaflet.css','vendor/pt-sans/latin-400.css','vendor/pt-sans/latin-700.css']){
  for(const [,asset] of read(p).matchAll(/url\(([^()]+)\)/g)){
    if(!asset.startsWith('data:')&&!asset.startsWith('#')) assert(fs.existsSync(path.resolve(root,path.dirname(p),asset.trim().replace(/['"]/g,''))),asset);
  }
}
const source=read('app.js');
const scoreCode=source.slice(source.indexOf('function segmentDistance('), source.indexOf('function simplifyDrawing('));
const ctx=vm.createContext({});
vm.runInContext(scoreCode,ctx);
const shape=data[0].shapes[0];
assert.equal(ctx.assess(shape,shape).score,100);
assert.equal(ctx.assess(shape.map(p=>[p[0]+.1,p[1]]),shape).score,0);
assert(!/chatgpt\.site|openai\.com|\.openai\//i.test(html+source));
console.log('237-route snapshot, all bundled HTML/CSS assets, scoring checks passed.');
