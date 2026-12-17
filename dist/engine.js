const sampleSpec=(title,server,endpoint,summary,root,fields,params=[],scope='Bearer token')=>({openapi:'3.0.3',info:{title},servers:[{url:server}],components:{securitySchemes:{token:{type:'http',scheme:'bearer',description:scope}}},security:[{token:[]}],paths:{[endpoint]:{get:{summary,parameters:params.map(name=>({in:'query',name,required:name==='organization'})),responses:{200:{content:{'application/json':{schema:root?{type:'object',properties:{[root]:array(fields)}}:array(fields)}}}}}}}})
function array(fields){return {type:'array',items:{type:'object',properties:Object.fromEntries(fields.map(f=>[f,{type:'string'}]))}}}
const samples=[
['Calendly','List scheduled meetings','https://developer.calendly.com/api-docs/calendly-api/scheduled-events/list-scheduled-events',sampleSpec('Calendly','https://api.calendly.com','/scheduled_events','List scheduled meetings','collection',['uri','name','start_time','status'],['organization','page_token','count'])],
['GitHub','List organization members','https://docs.github.com/en/rest/orgs/members',sampleSpec('GitHub','https://api.github.com','/orgs/{org}/members','List organization members','',['login','id','type','html_url'],['page','per_page'],'Members read access for private memberships')],
['Slack','List workspace members','https://docs.slack.dev/reference/methods/users.list/',sampleSpec('Slack','https://slack.com/api','/users.list','List workspace members','members',['id','name','real_name','deleted'],['cursor','limit'],'users:read')]
]
function https(s){try{let u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&!/[{}]/.test(s)&&!u.hostname.endsWith('.local')&&!/^(localhost|\[|[0-9.]+$)/.test(u.hostname)}catch{return false}}
function readSpec(text,source=''){
 if(!text.trim()||text.length>4000000)throw Error('Provide documentation up to 4 MB.')
 let d
 try{d=JSON.parse(text)}catch{if(/^\s*(?:openapi|swagger|paths|info):/m.test(text))d=jsyaml.load(text,{schema:jsyaml.JSON_SCHEMA})}
 if(!d?.paths){
 const body=text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ')
 const paths={},hosts=new Set()
 for(const m of body.matchAll(/\bGET\s+(https:\/\/[\w.:-]+)?(\/[\w./{}~-]*)/gi)){
 if(m[1])hosts.add(m[1])
 paths[m[2]]={get:{summary:m[2].replace(/[\/_-]/g,' ').trim()||'Read data'}}
 }
 if(hosts.size>1)throw Error('Paste endpoints for a single API host.')
 d={paths,servers:[{url:[...hosts][0]||''}],plain:true}
 }
 const resolve=x=>{for(let i=0;i<10&&x?.$ref?.startsWith('#/');i++)x=x.$ref.slice(2).split('/').reduce((a,k)=>Object.hasOwn(a||{},k)?a[k]:undefined,d);return x||{}}
 const base=d.servers?.[0]?.url||(d.host?'https://'+d.host+(d.basePath||''):'')
 let ops=[]
 for(const [path,p] of Object.entries(d.paths)){
 const v=p?.get;if(!v||!path.startsWith('/')||path.includes('..')||/[?#\\]/.test(path))continue
 const r=resolve(v.responses?.['200']||v.responses?.['201']||v.responses?.default)
 let schema=resolve(r.content?.['application/json']?.schema||r.schema),root=''
 const arr=Object.entries(schema.properties||{}).find(([k,f])=>resolve(f).type==='array')
 if(arr){root=arr[0];schema=resolve(arr[1])}
 const fields=Object.keys(resolve(schema.items||schema).properties||{}).filter(k=>!/(secret|token|password|credential|api_key)/i.test(k)).slice(0,15)
 const params=[...(p.parameters||[]),...(v.parameters||[])].map(resolve)
 const query=params.filter(x=>x.in==='query').map(x=>x.name)
 const required=params.filter(x=>x.required&&x.in!=='path').map(x=>({name:x.name,in:x.in}))
 let security=v.security??d.security,rule=security?.[0],key=Object.keys(rule||{})[0],scheme=resolve((d.components?.securitySchemes||d.securityDefinitions)?.[key])
 let auth=security?.length===0?'None':!key?'Unspecified':Object.keys(rule).length>1?'Custom':scheme.type==='oauth2'||scheme.scheme==='bearer'?'Bearer':scheme.type==='apiKey'&&scheme.in==='header'?'Header key':'Custom'
 let page=query.includes('page_token')?'page_token':query.includes('cursor')?'cursor':query.includes('page')?'page':'single'
 let host=v.servers?.[0]?.url||p.servers?.[0]?.url||base
 ops.push({path,summary:String(v.summary||v.operationId||path).slice(0,145),desc:String(v.description||'').slice(0,250),auth,header:scheme.name,scope:[...(Array.isArray(rule?.[key])?rule[key]:[]),scheme.description].filter(Boolean).join(' ').slice(0,180),root,fields,page,required,query,host,limit:JSON.stringify(Object.keys(r.headers||{}).filter(x=>/rate.?limit|retry-after/i.test(x)))})
 }
 if(!ops.length)throw Error('No GET operations found. Upload OpenAPI JSON or YAML, or paste lines like GET https://api.example.com/customers.')
 return {title:String(d.info?.title||'Custom API'),base,ops,plain:!!d.plain}
}
function words(s){return String(s).replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>1&&!['the','and','all','get','fetch','list','show','from','with','for','their','api'].includes(x)).map(w=>w.replace(/s$/,'')).map(w=>['employee','member','user','people','staff'].includes(w)?'member':['meeting','appointment','event'].includes(w)?'event':w)}
function rank(ops,q){
 const terms=new Set(words(q))
 const bags=ops.map(o=>words([o.path,o.summary,o.desc,...o.fields].join(' ')))
 const count=new Map()
 for(const bag of bags)for(const w of new Set(bag))count.set(w,(count.get(w)||0)+1)
 return ops.map((op,i)=>({op,score:[...terms].reduce((sum,w)=>sum+(bags[i].includes(w)?(1+Math.log((1+ops.length)/(1+count.get(w))))*(words(op.path+' '+op.summary).includes(w)?3:1):0),0)})).sort((a,b)=>b.score-a.score)
}
async function run(plan,env,send=fetch,log=console.info){
 const need=k=>{if(!env[k])throw Error('Set '+k);return env[k]}
 const variable=s=>'PARAM_'+s.toUpperCase().replace(/[^A-Z0-9]/g,'_')
 const results=[]
 for(const op of plan){
 const url=new URL(op.host.replace(/\/$/,'')+op.path.replace(/\{([^}]+)\}/g,(_,k)=>encodeURIComponent(need(variable(k)))))
 if(url.protocol!=='https:'||url.origin!==new URL(op.host).origin||env.API_ORIGIN!==url.origin)throw Error('Confirm API_ORIGIN before running')
 const headers={Accept:'application/json'}
 if(op.auth==='Bearer')headers.Authorization='Bearer '+need('API_TOKEN')
 else if(op.auth==='Header key')headers[op.header]=need('API_TOKEN')
 else if(op.auth!=='None')throw Error('Review authentication first')
 for(const p of op.required){
 if(p.in==='query')url.searchParams.set(p.name,need(variable(p.name)))
 else if(p.in==='header')headers[p.name]=need(variable(p.name))
 else throw Error('Unsupported parameter '+p.name)
 }
 const records=[],seen=new Set()
 for(let page=1;page<=100;page++){
 let res
 for(let attempt=0;attempt<3;attempt++){
 res=await send(url,{headers,redirect:'error',signal:AbortSignal.timeout(15000)})
 log('GET '+op.path+' · page '+page+' · HTTP '+res.status)
 if(res.ok)break
 if((res.status!==429&&res.status<500)||attempt===2)throw Error('HTTP '+res.status)
 const wait=Number(res.headers.get('retry-after')??2**attempt)
 if(!Number.isFinite(wait)||wait>30)throw Error('Retry later')
 await new Promise(r=>setTimeout(r,wait*1000))
 }
 const data=await res.json()
 if(data?.ok===false)throw Error('Provider rejected request')
 const list=op.root?data[op.root]:data
 if(list==null||op.root&&!Array.isArray(list))throw Error('Unexpected response shape')
 const items=Array.isArray(list)?list:[list]
 for(const row of items)records.push(op.fields.length?Object.fromEntries(op.fields.map(k=>[k,row?.[k]??null])):row)
 let next=op.page==='cursor'?data.response_metadata?.next_cursor||data.next_cursor:op.page==='page_token'?data.pagination?.next_page_token||data.next_page_token:op.page==='page'&&/rel="next"/.test(res.headers.get('link')||'')?page+1:null
 if(!next)break
 if(seen.has(next)||page===100)throw Error('Pagination stopped for review')
 seen.add(next);url.searchParams.set(op.page,next)
 }
 results.push({path:op.path,records})
 }
 return results
}
samples[0][1]='Find employees who haven’t used Calendly in the last 30 days'
Object.assign(samples[0][3].paths,
 sampleSpec('Calendly','https://api.calendly.com','/users/me','Identify the connected organization','',['current_organization','uri']).paths,
 sampleSpec('Calendly','https://api.calendly.com','/organization_memberships','Get all organization members','collection',['user','role'],['organization','page_token','count']).paths)
samples[0][3].paths['/scheduled_events'].get.responses[200].content['application/json'].schema.properties.collection.items.properties.event_memberships={type:'array'}
