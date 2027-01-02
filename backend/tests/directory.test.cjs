const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildSync } = require('esbuild');

const entry = `
export * from './directory/repository';
export * from './directory/compact';
export * from './directory/packed';
export * from './services/statisticsStreamerSearchService';
`;
function bundle(contents, format = 'cjs') {
  return buildSync({stdin:{contents,resolveDir:path.resolve(__dirname,'../src')},
    bundle:true,write:false,format,logLevel:'silent'}).outputFiles[0].text;
}
const lib = {};
new Function('module',bundle(entry))(lib);
const { PREFIX, enqueue, drain, compact, searchDirectory,
  searchStatisticsStreamers, mergeChanges, generation, reduceBin } = lib.exports;
const key = i => 'CHZZK:' + i.toString(16).padStart(32,'0');
const now = Date.now();

class Bucket {
  objects = new Map();
  revision = 0;
  async put(name, bytes, {onlyIf} = {}) {
    const old = this.objects.get(name);
    if (onlyIf?.etagMatches && old?.etag !== onlyIf.etagMatches) return null;
    if (onlyIf?.etagDoesNotMatch && old) return null;
    const data = Buffer.from(bytes);
    const value = { data, etag:String(++this.revision), key:name, uploaded:new Date(), size:data.length };
    this.objects.set(name,value);
    return value;
  }
  async head(name) { return this.objects.get(name) ?? null; }
  async get(name,{range} = {}) {
    const obj = await this.head(name);
    if (!obj) return null;
    const data = range ? obj.data.subarray(range.offset,range.offset+range.length) : obj.data;
    return {...obj,json:async()=>JSON.parse(data),arrayBuffer:async()=>new Uint8Array(data).buffer};
  }
  async list({prefix,limit}) {return {objects:[...this.objects.values()].filter(o=>o.key.startsWith(prefix)).slice(0,limit)}}
  async delete(names) {for(const name of [names].flat())this.objects.delete(name)}
  json(name) {return JSON.parse(this.objects.get(PREFIX+name).data)}
}

test('concurrent inbox, lost acknowledgment, compaction, rename during rebuild and rollback',async()=>{
  const b=new Bucket();
  await Promise.all(Array.from({length:20},(_,i)=>enqueue(b,Array.from({length:50},(_,j)=>[key(i*50+j),'별빛 Luna '+(i*50+j)]),now)));
  const del=b.delete;
  b.delete=async()=>{throw Error('ack lost')};
  await assert.rejects(drain(b),/ack lost/);
  b.delete=del;
  await drain(b);
  assert.equal(b.json('head').delta.length,1000);
  async function finish(t) {
    for(let i=0;i<85;i++)if(await compact(b,t))return;
    assert.fail('not published');
  }
  await compact(b,now);
  await enqueue(b,[[key(0),'다른 이름'],['SOOP:bob','특별한 방송']],now+1);
  await drain(b);
  await finish(now);
  const first=b.json('head');
  assert.equal(b.json('build/'+first.active+'/manifest').count,1000);
  assert.equal(first.delta.length,2);
  assert.equal((await searchDirectory(b,'빛 ＬＵＮＡ','CHZZK')).length,8);
  assert.deepEqual(await searchDirectory(b,'른이','ALL'),[[key(0),'다른 이름']]);
  assert.deepEqual(await searchDirectory(b,'특별','CHZZK'),[]);
  assert.deepEqual(await searchDirectory(b,'특별','SOOP'),[['SOOP:bob','특별한 방송']]);
  await finish(now+2*86400000);
  const second=b.json('head');
  assert.equal(second.delta.length,0);
  const rows=await searchDirectory(b,'빛luna','ALL');
  assert.equal(rows.length,8);
  assert.deepEqual(await searchDirectory(b,'른이','CHZZK'),[[key(0),'다른 이름']]);
  await b.delete(generation(second.active)+'manifest');
  const cold=Object.create(b);
  assert.deepEqual(await searchDirectory(cold,'특별','SOOP'),[['SOOP:bob','특별한 방송']]);
  assert.equal((await searchDirectory(cold,'빛luna','ALL')).length,8);
  assert.deepEqual(mergeChanges([[key(1),null,5]],[[key(1),'stale',1]]),[[key(1),null,5]]);
  await assert.rejects(reduceBin([[0,10*1024**2]],()=>assert.fail('over budget')),/overflow/);
});

test('optional directory respects registration, platform, local-only search and storage errors',async()=>{
  const b=new Bucket();
  await enqueue(b,[[key(1),'테스트'],[key(2),'테스트 신규']],now);await drain(b);
  const db={prepare(sql){return {bind(){return {all:async()=>({results:sql.includes('FROM streamerChannel')?
    [{id:1,platform:'CHZZK',channel_name:'테스트',channel_url:'https://chzzk.naver.com/'+key(1).slice(6),slug:'test'}]:[]})}}}}};
  const prev=global.fetch;
  global.fetch=async()=>Response.json({content:{data:[]},DATA:[]});
  try{
    const search=(bucket,external=true)=>searchStatisticsStreamers(db,'테스트',external,'ALL',bucket);
    const result=await search(b);
    assert.equal(result.streamers.length,2);
    assert.equal(result.streamers[0].profileSlug,'test');
    assert.equal((await search(b,false)).streamers.length,1);
    assert.equal((await search({get:async()=>{throw Error('offline')}})).streamers.length,1);
  }finally{global.fetch=prev}
});

test('only exact platform discoveries enter the inbox and become partial matches after drain',async()=>{
  const b=new Bucket(), pending=[], states=[];
  const db={prepare:()=>({bind:()=>({all:async()=>({results:[]})})})};
  const prev=global.fetch;
  const search=(q,external=true)=>searchStatisticsStreamers(db,q,external,'CHZZK',b,
    promise=>pending.push(promise),state=>states.push(state));
  try {
    global.fetch=async()=>Response.json({content:{data:[{channel:{
      channelId:key(42).slice(6),channelName:'달빛 은하수'
    }}]},DATA:[]});
    await search('은하');
    assert.equal(pending.length,0);
    await search('달빛은하수');
    await Promise.all(pending);
    assert.equal(pending.length,1);
    await drain(b);
    global.fetch=async()=>Response.json({content:{data:[]},DATA:[]});
    assert.equal((await search('빛은하')).streamers[0].id,'directory:'+key(42));
    assert.equal((await search('빛은하',false)).streamers.length,0);
    assert.deepEqual(states,['miss','miss','hit']);
  } finally {global.fetch=prev}
});

test('native local R2 supports conditional publication, replay and range reads', async()=>{
  const { Miniflare }=require('miniflare');
  const script=bundle(`
    import {enqueue,drain,searchDirectory,PREFIX,replace} from './directory/repository';
    import {compact} from './directory/compact';
    export default {async fetch(req,{STREAMER_DIRECTORY:DIR}){
      try {
        const url=new URL(req.url);
        if(url.pathname==='/seed'){
          await enqueue(DIR,[['CHZZK:'+'a'.repeat(32),'달빛 루나']],1);
          await drain(DIR);
          let rejected=false;
          try{await replace(DIR,PREFIX+'head',{})}catch{rejected=true}
          return Response.json({rejected});
        }
        if(url.pathname==='/build'){
          for(let j=0;j<10;j++)if(await compact(DIR,Date.now()))return Response.json(true);
          return Response.json(false);
        }
        return Response.json(await searchDirectory(DIR,'빛루','CHZZK'));
      }catch(err){return Response.json({error:err.stack},{status:500})}
    }};
  `,'esm');
  const config=name=>require('node:fs').readFileSync(path.resolve(__dirname,'../'+name),'utf8');
  const portal=config('wrangler.toml');
  const collector=config('wrangler.directory.toml');
  const binding=/binding = "STREAMER_DIRECTORY"\s+bucket_name = "([^"]+)"/;
  const bucket=collector.match(binding)[1];
  assert.equal(portal.split('[[env.production.r2_buckets]]')[1].match(binding)[1],bucket);
  assert.equal(bucket,'vdebut-streamer-directory');
  assert.match(collector,/CHZZK_PAGES_PER_RUN = "0"/);
  assert.doesNotMatch(collector,/\*\/10/);
  const workers=['portal','builder'].map(name=>({name,modules:true,script,
    r2Buckets:{STREAMER_DIRECTORY:bucket},compatibilityDate:'2025-06-01'}));
  const mf=new Miniflare({workers,r2Persist:false});
  try{
    const builder=await mf.getWorker('builder');
    const fetchJson=async (name,other=false)=>{
      const r=other ? await builder.fetch('http://localhost/'+name) : await mf.dispatchFetch('http://localhost/'+name);
      const value=await r.json();
      assert.equal(r.status,200,JSON.stringify(value));
      return value;
    };
    assert.deepEqual(await fetchJson('seed'),{rejected:true});
    let done=false;
    for(let i=0;i<9&&!done;i++)done=await fetchJson('build',i%2===0);
    assert.equal(done,true);
    assert.deepEqual(await fetchJson('find'),[['CHZZK:'+'a'.repeat(32),'달빛 루나']]);
  }finally{await mf.dispose()}
});
