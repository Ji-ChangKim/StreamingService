// Run with Node 22 from backend. Optional argument: local array of [CHZZK id, name] pairs.
// Real workerd. --native uses Miniflare's temporary R2, otherwise an in-memory test double.
const { Miniflare } = require('miniflare');
const { buildSync } = require('esbuild');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const dir = path.resolve(__dirname, '../src/directory');
const native = process.argv.includes('--native');
const input = process.argv.slice(2).find(arg=>arg!=='--native');
const fixture = input ? JSON.parse(fs.readFileSync(input, 'utf8')) : Array.from({length:1400},(_,i)=>['', ['별빛Luna','뉴스 채널','테스트'][i%3]+i.toString(36)]);
const entry = `
import {compact} from './compact';
import {searchDirectory} from './repository';
export default {async fetch(req,env){
  const {op,q}=await req.json();
  const stats={get:0,put:0,head:0,delete:0,bytes:0};
  const bucket={};
  for(const name of ['get','put','head','delete'])bucket[name]=async(...args)=>{
    stats[name]++;
    const [key,value,opt]=args;
    if(env.DIR){
      const obj=await env.DIR[name](...args);
      if(name==='get'&&obj)stats.bytes+=value?.range?.length??obj.size;
      return obj;
    }
    const res=await env.STORE.fetch('http://mock/'+key,{
      method:name.toUpperCase(),body:name==='put'?value:undefined,
      headers:{options:JSON.stringify((name==='put'?opt:value)||{})}
    });
    if(!res.ok)return null;
    const size=Number(res.headers.get('size'));
    if(name==='get')stats.bytes+=size;
    return {size,etag:res.headers.get('etag'),json:()=>res.json(),arrayBuffer:()=>res.arrayBuffer()};
  };
  try {
    // A fresh wrapper intentionally exercises the cold directory on every search.
    const answer=op==='compact'?await compact(bucket,Date.now()):await searchDirectory(
      op==='warm' && env.DIR ? env.DIR : bucket,q,'ALL');
    return Response.json({answer,stats});
  } catch(e){return Response.json({error:e.stack,stats},{status:500})}
}};`;
const options = { bundle:true, write:false, logLevel:'silent' };
const script = buildSync({...options, stdin:{contents:entry,resolveDir:dir},format:'esm'}).outputFiles[0].text;
const packed = buildSync({...options,entryPoints:[dir+'/packed.ts'],format:'cjs'}).outputFiles[0].text;
const lib = {};
new Function('module',packed)(lib);
const {partition,PARTS,encode, BINS}=lib.exports;
const objects=new Map();
const bucket={
  async put(key,bytes){
    const data=Buffer.from(bytes);
    objects.set(key,{data,etag:createHash('sha256').update(data).digest('hex')});
  },
  async get(key){return {json:()=>JSON.parse(objects.get(key).data)}},
  async head(key){return objects.get(key)}
};
async function store(req){
  const key=new URL(req.url).pathname.slice(1);
  const {range,onlyIf}=JSON.parse(req.headers.get('options'));
  if(req.method==='DELETE'){objects.delete(key);return new Response(null)}
  if(req.method==='PUT'){
    if(onlyIf?.etagMatches && objects.get(key)?.etag!==onlyIf.etagMatches)return new Response(null,{status:412});
    if(onlyIf?.etagDoesNotMatch && objects.has(key))return new Response(null,{status:412});
    await bucket.put(key,await req.arrayBuffer());
  }
  if(!objects.has(key))return new Response(null,{status:404});
  let {data,etag}=objects.get(key);
  if(range)data=data.subarray(range.offset,range.offset+range.length);
  return new Response(req.method==='GET'?new Uint8Array(data):null,{headers:{etag,size:String(data.length)}});
}
const mf = new Miniflare({modules:true,script,...(native?{r2Buckets:['DIR'],r2Persist:false}:{serviceBindings:{STORE:store}}),inspectorPort:0,compatibilityDate:'2025-06-01'});
async function monitor(){
 let url=await mf.getInspectorURL(),ws=new WebSocket(new URL("/core:user:",url));await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});let id=0,reqs=new Map();
 ws.onmessage=e=>{let x=JSON.parse(e.data);if(reqs.has(x.id)){reqs.get(x.id)(x.result||x.error);reqs.delete(x.id)}};
 function call(method){return new Promise(ok=>{reqs.set(++id,ok);ws.send(JSON.stringify({id,method}))})}
 return {ws,call}
}
const quant=(a,r)=>+a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*r)-1].toFixed(2);
let busy=false, timer, socket, peak=[0,0],counts={};
const callWorker=async (op,q)=>{
  const start=performance.now();
  const r=await mf.dispatchFetch('http://local/',{method:'POST',body:JSON.stringify({op,q})});
  const {stats,answer,error}=await r.json();
  if(error)throw Error(error);
  for(const k in stats)counts[k]=(counts[k]||0)+stats[k];
  return {answer,time:performance.now()-start};
};
async function main(){
 await mf.ready;
 const storage=native?await mf.getR2Bucket('DIR'):bucket;
 const prefix='directory/v1/';
 const groups=Array.from({length:PARTS},()=>[]);
 const N=1000000;
 for(let i=0;i<N;i++){
   const [original,name]=fixture[i%fixture.length];
   const id='CHZZK:'+(i<fixture.length&&original?original:createHash('sha256').update('channel'+i).digest('hex').slice(0,32));
   groups[partition(id)].push([id,i<fixture.length?name:name+'_'+i.toString(36)]);
 }
 const blocks=[];
 for(let p=0;p<PARTS;p++){
   let offset=0,parts=[],spans=[];
   for(let i=0;i<groups[p].length;i+=128){
     const buf=encode(groups[p].slice(i,i+128));parts.push(buf);spans.push([offset,buf.length]);offset+=buf.length;
   }
   blocks.push(spans);
   await storage.put(prefix+'build/fixture/data/'+p,new Uint8Array(Buffer.concat(parts)));
 }
 await storage.put(prefix+'build/fixture/manifest',JSON.stringify({blocks,count:N,tokens:{}}));
 const frozen=Array.from({length:Number(process.env.DIRECTORY_CHANGES||1)},(_,i)=>{
   const [key,name]=groups[i%PARTS][Math.floor(i/PARTS)];
   return [key,i===0?'변경된이름':name,1];
 });
 console.log('changes',frozen.length);
 await storage.put(prefix+'head',JSON.stringify({active:'fixture',previous:null,builtAt:0,delta:frozen}));
 groups[0][0][1]='변경된이름';
 const {ws,call}=await monitor();socket=ws;
 timer=setInterval(async()=>{
   if(busy)return;busy=true;
   const m=await call('Runtime.getHeapUsage');
   const extra=m.backingStorageSize+m.embedderHeapUsedSize;
   peak[0]=Math.max(peak[0],(m.usedSize+extra)/1048576);
   if ((m.totalSize+extra)/1048576 > peak[1]) {
     peak[1]=(m.totalSize+extra)/1048576;
     peak[2]=m.totalSize/1048576;
     peak[3]=m.backingStorageSize/1048576;
   }
   busy=false;
 },15);
 console.log('seed',fixture.length,N);
 let start=performance.now();
 for(let i=0;i<100;i++){
   await callWorker('compact');
   if(i%8===7)console.log('step',i+1,peak,counts);
   if(i>=PARTS/8+BINS&&!await storage.head(prefix+'job'))break;
 }
 const head=await (await storage.get(prefix+'head')).json();
 assert.notEqual(head.active,'fixture');
 const manifest=await (await storage.get(prefix+'build/'+head.active+'/manifest')).json();
 assert.equal(manifest.count,N);
 console.log('built',performance.now()-start,counts,peak,Object.keys(manifest.tokens).length);
 assert.ok(peak[1]>0 && peak[1]<=90, 'index allocation exceeds 90 MiB or inspector unavailable');
 const rows=groups.flat(),normalized=rows.map(r=>r[1].normalize('NFKC').replace(/\s+/g,'').toLowerCase());
 const qs=['없는채널','가','이','Ａ','_','가 나','aaaaaaa','00000','변경된이름','a_a','🚀'];
 for(let i=1;i<=20;i++){const s=normalized[Math.floor(N*i/21)];qs.push(s,s.slice(-3),s.slice(1,4),s.slice(0,1),s.slice(-2))}
 const want=qs.map(s=>{const q=s.normalize('NFKC').replace(/\s+/g,'').toLowerCase();const a=[];if(q)for(let i=0;i<N&&a.length<8;i++)if(normalized[i].includes(q))a.push(rows[i]);return a});
 counts={};peak=[0,0];const times=[];
 for(let i=0;i<qs.length;i++){
   const {answer,time}=await callWorker('search',qs[i]);assert.deepEqual(answer,want[i]);times.push(time);
 }
 console.log('search',qs.length,counts,quant(times,.5),quant(times,.95),peak);
 // Also exercise an active change log while 32 requests share a real binding.
 const delta=Array.from({length:1600},(_,i)=>['SOOP:extras'+i,'신규사전항목',Date.now()]);
 await storage.put(prefix+'head',JSON.stringify({...head,delta}));
 assert.equal((await callWorker('warm','신규사전항목')).answer.length,8);
 await Promise.all(qs.slice(0,32).map(async(q,i)=>{
   const actual=(await callWorker('warm',q)).answer;
   assert.deepEqual(actual.filter(([id])=>id.startsWith('CHZZK:')),want[i]);
 }));
 console.log('concurrent',32,peak);
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{clearInterval(timer);socket?.close();await mf.dispose()});
