const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../dist');
const app=fs.readFileSync(root+'/app.js','utf8');
const nodes={};
function make(id){return {id,hidden:false,value:'',disabled:false,textContent:'',innerHTML:'',style:{},dataset:{},classList:{toggle(){}},attrs:{},setAttribute(k,v){this.attrs[k]=v},querySelectorAll(){return []},append(){},focus(){}}}
function node(id){return nodes[id]??=make(id)}
node('length').value='10';node('config').hidden=true;
const filters=['brt','antar','non','jak'].map(value=>({value,checked:true}));
const modes=['combined','guess','map'].map(mode=>Object.assign(make(mode),{dataset:{mode}}));
const doc={querySelector(s){return node(s.slice(1))},querySelectorAll(s){if(s==='nav button')return modes;if(s==='.filters input:checked')return filters.filter(f=>f.checked);if(s==='.suggestions')return [node('start-suggestions'),node('end-suggestions')];return []},createElement(){return make('element')}};
const pending=[];
const ctx=vm.createContext({document:doc,window:{},console,fetch:async p=>({ok:true,json:async()=>JSON.parse(fs.readFileSync(path.resolve(root,p),'utf8'))}),setTimeout(fn){pending.push(fn)},alert(){},AbortController});
vm.runInContext(app,ctx);
setImmediate(async()=>{
  assert.equal(vm.runInContext('routes.length',ctx),237);
  assert.equal(node('pool').textContent,'237 rute dalam pilihan');
  modes[1].onclick();
  const current=vm.runInContext('deck[index]',ctx);
  node('start').value=current.ends[0].name;
  node('end').value=current.ends[1].name;
  vm.runInContext('checkInputs()',ctx);
  assert(!node('submit').disabled);
  await node('submit').onclick();
  assert.match(node('feedback').innerHTML,/Betul/);
  assert.equal(node('score').textContent,'100 poin');
  node('next').onclick();
  for(let i=1;i<10;i++)node('skip').onclick();
  assert(node('game').hidden);
  assert(!node('results').hidden);
  assert.match(node('results').innerHTML,/100 \/ 1000 poin/);
  filters.forEach(f=>f.checked=f.value==='brt');
  node('restart').onclick();
  assert.equal(node('pool').textContent,'14 rute dalam pilihan');
  assert.equal(vm.runInContext('deck.length',ctx),10);
  console.log('App load, filter, mode switch, correct answer, scoring, skip and results flow passed.');
});
