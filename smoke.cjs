const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname)
const code=['engine.js','cal-report.js','planner.js'].map(f=>fs.readFileSync('dist/'+f,'utf8')).join('\n')
const ctx={assert,console,Response,URL,URLSearchParams,AbortSignal,setTimeout,jsyaml:require('./dist/yaml.js'),warehouse:fs.readFileSync('examples/warehouse.yaml','utf8')}
vm.runInNewContext(code+`
let mode,options,chosen,sample=0,spec=readSpec(JSON.stringify(samples[0][3])),intent=samples[0][1];
(async()=>{
 const data=readSpec(warehouse)
 assert.equal(data.ops.length,2)
 assert.equal(rank(data.ops,'List stock quantities')[0].op.path,'/stock')
 await suggest()
 assert.ok(cal&&gap&&!choice)
 assert.equal(chosen.length,3)
 const now=Date.now()
 for(const [window,counts] of [[7,'3,1,0,0,1'],[30,'5,3,0,0,4'],[60,'6,3,0,2,4']]){
  const rows=await connector({token:'demo',days:window,now,fetcher:mock(now,'admin'),log:()=>{}})
  assert.equal(rows.map(r=>r.count).join(','),counts)
 }
 await assert.rejects(connector({token:'demo',days:30,now,fetcher:mock(now,'member'),log:()=>{}}),/403/)
 for(const i of [1,2]){
   sample=i;intent=samples[i][1];spec=readSpec(JSON.stringify(samples[i][3]));await suggest()
   assert.equal(chosen.length,1);assert.equal(cal,false)
   let hits=0
   const res=await run(chosen,{API_ORIGIN:new URL(spec.base).origin,PARAM_ORG:'demo',API_TOKEN:'mock'},async url=>{
    hits++
    const rows=[{id:hits}]
    return new Response(JSON.stringify(i===1?rows:{members:rows,response_metadata:{next_cursor:hits===1?'next':''}}),{headers:i===1&&hits===1?{Link:'<next>; rel="next"'}:{}})
   },()=>{})
   assert.equal(hits,2);assert.equal(res[0].records.length,2)
 }
 console.log('PASS: YAML, GET selection, missing login, 7/30/60 days, 403, GitHub and Slack paging')
})()`,ctx).catch(e=>{console.error(e);process.exitCode=1})
