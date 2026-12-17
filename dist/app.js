let aiReady=false,canDownload=false,deny=false;let step=0,tab=0,app='',url='',raw='',intent='',sample=-1,source='',mode='',spec,options=[],chosen=[],plan=[],logs=[],result=null,failed='',busy=false,approved=false,runId=0
const button=(label,action,style='primary space')=>`<button class="${style}" onclick="${action}">${label}${style.includes('primary')?icon(4):''}</button>`
const heading=(a,b)=>`<h2 class=hero>${a}</h2><p>${b}</p>`
const warn=msg=>$('#msg').textContent=msg
const item=(title,sub,i)=>`<div class=node><span class=icon>${icon(i)}</span><span>${esc(title)}<small>${esc(sub)}</small></span></div>`
async function enableAI(b){
 b.disabled=true;b.textContent='Preparing local model…'
 try{const m=await LanguageModel.create();m.destroy();aiReady=true;canDownload=false;b.textContent='On-device AI ready'}
 catch{b.textContent='Model unavailable · Local matching enabled'}
}
function resetDemo(){location.reload()}
function dialog(t,body){const d=$('dialog');d.innerHTML='<div class="row end"><h2>'+t+'</h2>'+button('✕',"$('dialog').close()",'link')+'</div>'+body;d.showModal()}
function guide(){dialog('How to build a connector','<p>Choose a sample or load your own public OpenAPI specification. Describe a read-only task, review the suggested GET endpoints, and run the sandbox.</p><div class=note>When Chrome’s built-in language model is available, it selects documented operations on device. Otherwise a small local classifier identifies the request type and a text matcher ranks operations. Code is assembled from the approved plan.</div><p>Examples use small endpoint excerpts. A direct URL must allow browser access. Paste or upload public documentation if blocked. Do not include credentials.</p><p class=space>Only direct fields are previewed. The Calendly example supports meeting counts. Other connectors export raw records. Activation is simulated.</p>')}
function go(n){if(busy)return;step=n;result=null;failed='';logs=[];approved=false;render();scrollTo(0,0)}
function render(){
 $('h1').textContent=step?app+' integration':'New integration'
 $('nav').innerHTML=['Describe','Build','Test','Activate'].map((s,i)=>`<button class="${i===step?'active':i<step?'done':''}" ${i>=step||busy?'disabled':''} onclick="go(${i})"><b>${i<step||approved?'✓':i+1}</b>${s}</button>`).join('<i></i>')
 if(!step)home();else if(step===1)review();else testing()
 $('article').insertAdjacentHTML('beforeend',button('See '+(step?result?'results':'workflow':'examples')+' ↓',"$('aside').focus()",'link mob'))
}
function home(){
 $('article').innerHTML=heading('What do you want to know?','Describe the data you need, then point to the API documentation.')+
 `<label for=goal>Data you need</label><textarea id=goal placeholder="e.g. List customers and their subscription plans" oninput="intent=this.value">${esc(intent)}</textarea>
 <label>API documentation</label><div class=sources>${['URL','Paste','Upload'].map((s,i)=>button(s,'tab='+i+';sample=-1;render()',tab===i?'sel':'')).join('')}</div>
 ${tab===0?`<input class=space type=url aria-label="Documentation URL" placeholder="https://api.example.com/openapi.json" value="${esc(url)}" oninput="url=this.value;sample=-1;$('#origin').textContent=''">${sample>=0?'<small id=origin>Uses a built-in excerpt of these docs</small>':'<small id=origin></small>'}`:tab===1?`<textarea class=space id=raw aria-label="Documentation text" placeholder="Paste OpenAPI JSON or YAML" oninput="raw=this.value">${esc(raw)}</textarea>`:`<input type=file class=space accept=".json,.yaml,.yml,.txt" onchange="loadFile(this)" aria-label="Upload documentation"><small id=fileNote>${raw?'Document loaded':'OpenAPI JSON or YAML, up to 4 MB'}</small>`}
 <div role=alert id=msg class=error></div>`+button('Analyze documentation','analyze(this)')
 $('aside').innerHTML='<div class=examples><h3>Start with an example</h3><p>Calendly shows what happens when the data you ask for doesn’t exist.</p>'+samples.map(([name,desc],i)=>button('<span class=icon>'+name[0]+'</span><span><b>'+name+'</b><small>'+desc+'</small></span><span class=push>'+icon(4)+'</span>','example('+i+')','template')).join('')+'</div>'
}
async function showModel(){
 const box=$('#ai')
 try{const state=await LanguageModel.availability();aiReady=state==='available';canDownload=state==='downloadable'}catch{}
 box.innerHTML=aiReady?'On-device AI available':canDownload?button('Download browser AI model (large download)','enableAI(this)','link'):'Local intent classifier · Language model unavailable'
}
function example(i){if(busy)return;sample=i;[app,intent,url]=samples[i];tab=0;render();$('main').scrollIntoView({block:'start'})}
async function loadFile(el){const f=el.files[0];raw='';if(!f)return;if(f.size>4e6)return warn('Choose a file under 4 MB.');raw=await f.text();$('#fileNote').textContent=f.name;warn('')}
async function fetchDoc(){
 if(!https(url))throw Error('Enter a public HTTPS documentation URL without tokens, query parameters or fragments.')
 const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('Documentation returned HTTP '+r.status+'. Paste the endpoint list or upload its OpenAPI file.')
 const reader=r.body.getReader(),decoder=new TextDecoder();let body='',size=0
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4e6){await reader.cancel();throw Error('Document exceeds 4 MB. Upload a smaller excerpt.')}body+=decoder.decode(value,{stream:true})}
 return body+decoder.decode()
}
async function analyze(b){
 if(busy)return
 if(!intent.trim())return warn('Describe the information you need.')
 if(/\b(delete|remove|create|update|write|revoke|send|patch)\b/i.test(intent))return warn('This prototype supports reads only. Try “List employees”.')
 busy=true;b.disabled=true;b.textContent='Reading documentation…';$('section').inert=true
 try{
 source=sample>=0?'Bundled excerpt':tab===0?'Fetched documentation':tab===1?'Pasted documentation':'Uploaded document'
 spec=readSpec(sample>=0?JSON.stringify(samples[sample][3]):tab===0?await fetchDoc():raw)
 spec.original=spec.base;app=app.trim()||spec.title
 b.textContent='Reviewing available data…';await suggest()
 busy=false;go(1)
 }catch(e){warn(e.name==='YAMLException'?'Invalid YAML. Check the document formatting.':e instanceof TypeError||e.name==='TimeoutError'?'Could not read that page. Some sites block browser access. Paste GET endpoints or upload OpenAPI JSON or YAML.':e.message);b.disabled=false;b.innerHTML='Analyze documentation '+icon(4)}
 finally{busy=false;$('section').inert=false}
}
function showOps(){
 let q=$('#search').value.toLowerCase()
 $('#ops').innerHTML=options.map((o,i)=>[o,i]).filter(([o])=>(o.path+' '+o.summary+' '+o.fields.join(' ')).toLowerCase().includes(q)).slice(0,100).map(([o,i])=>`<label class=check><input type=checkbox ${chosen.includes(o)?'checked':''} onchange="toggleOp(${i},this)"><span><span class=path>GET ${esc(o.path)}</span><br>${esc(o.summary)}<br><small>${esc(o.fields.join(', ')||'Response fields unspecified')}</small></span></label>`).join('')||'<p>No matching endpoints.</p>'
}
function toggleOp(i,el){warn('');if(el.checked&&chosen.length>=5){el.checked=false;return warn('Select at most five endpoints.')}chosen=el.checked?[...chosen,options[i]]:chosen.filter(o=>o!==options[i]);update();const t=$('#trace');if(t)t.outerHTML=planTrace()}
function update(){
 const ops=step===1?chosen:plan
 $('aside').innerHTML='<span class="tag flow">Workflow</span>'+[item(app,spec.base||'Confirm the base URL',sample===0?0:7),...ops.map(o=>item(o.summary,'GET '+o.path,5)),...(reportMode()?[item('Count meetings per person','Last '+days+' days, cancellations excluded',2)]:[]),item('Review in CloudEagle','Nothing is written back',3)].join('<div class=wire></div>')+(ops.length?`<details class=more><summary class=link>Request details</summary><table>${ops.map(o=>`<tr><td><b class=path>${esc(o.path)}</b></td><td>${esc(o.auth)} auth · ${o.page==='single'?'single page':esc(o.page)+' paging'} · ${o.limit==='[]'?'rate limit not stated':esc(o.limit)}</td></tr>`).join('')}</table></details>`:'')
}
function prepare(){
 if(!choice)return warn('Choose how to interpret activity first.')
 if(reportMode()&&(!Number.isInteger(days)||days<1||days>365))return warn('Enter a whole number of days from 1 to 365.')
 if(reportMode()&&spec.base!=='https://api.calendly.com')return warn('Restore the Calendly base URL before continuing.')
 if(!chosen.length)return warn('Choose at least one GET endpoint.')
 if(!https(spec.base))return warn('Provide a public HTTPS API base URL. Replace any server variables.')
 if(chosen.some(o=>o.host&&o.host!==spec.base&&o.host!==spec.original&&https(o.host)&&new URL(o.host).origin!==new URL(spec.base).origin))return warn('Different API hosts detected. Use a single-host document and verify its URL.')
 plan=chosen.map(o=>({...o,host:spec.base}))
 go(2)
}
function testing(){
 const n=result?.reduce((a,b)=>a+b.records.length,0)
 const links='<div class=links>'+button('View code','code()','link')+(logs.length?button('View test log','showLogs()','link'):'')+'</div>'
 if(step===2){
  $('article').innerHTML=heading('Test on sample data','Runs the connector against fictional responses. Nothing is sent to '+esc(app)+'.')+
  `<label>Scenario</label><div class=seg>${['Normal access','Missing permissions'].map((s,i)=>`<button class="${(i===1)===deny?'sel':''}" onclick="deny=${i===1};result=null;failed='';logs=[];render()">${s}</button>`).join('')}</div>`+
  (plan.some(o=>o.auth==='Custom'||o.auth==='Unspecified')?'<div class=alert>The docs don’t say how to authenticate. The exported script stops until you set it up.</div>':'')+
  (failed?'<div class=alert role=alert><b>'+(failed==='HTTP 403'?'Access denied (403).':esc(failed))+'</b> '+(failed==='HTTP 403'?'This token can’t read the whole organization, so the report would undercount everyone else. Approval is locked until a run passes.':'Check the operation settings.')+'</div>':'')+
  (result?'<div class=pass><i>✓</i>Passed with '+n+' fictional record'+(n===1?'':'s')+'</div>':'')+
  (failed==='HTTP 403'?button('Retry as an admin (sample)','deny=false;sandbox(this)'):result?button('Continue to approval','step=3;render();scrollTo(0,0)'):button('Run test','sandbox(this)'))+links
 }else{
  $('article').innerHTML=heading(approved?'Approved':'Approve the connector',approved?'Nothing was deployed. This approval lasts for this demo session only.':'Check exactly what will run.')+
  `<div class=facts><div><span>Reads from</span><b>${esc(new URL(spec.base).host)}</b></div><div><span>Requests</span><b>${plan.length} read-only</b></div><div><span>Changes in ${esc(app)}</span><b>None</b></div><div><span>Not yet verified</span><b>Live access and real data</b></div></div>`+
  (approved?button('Download connector','download()')+button('Undo approval','approved=false;render()','link space'):'<label class=agree><input type=checkbox onchange="$(\'#approve\').disabled=!this.checked"> I reviewed the sample output and access needed</label><button id=approve class="primary space" disabled onclick="approved=true;render()">Approve</button>')+links
 }
 if(!result){update();return}
 if(reportMode()){$('aside').innerHTML=summaryTable();return}
 $('aside').innerHTML='<span class="tag rep">Sample output</span>'+result.map(({path,records})=>`<div class=card><b class=path>GET ${esc(path)}</b><div class=scroll><table><thead><tr>${Object.keys(records[0]).map(k=>'<th>'+esc(k)+'</th>').join('')}</tr></thead><tbody>${records.map(r=>'<tr>'+Object.values(r).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div></div>`).join('')+'<p><small>Values are invented from the field names.</small></p>'
}
function fake(k,i){if(/url/i.test(k))return 'https://example.com/user-'+(i+1);if(/^type$/i.test(k))return 'User';if(/date|time|_at$/i.test(k))return '2026-12-0'+(i+1);if(/email/i.test(k))return 'person'+i+'@example.org';if(/name|login/i.test(k))return ['Maya Rao','Leo Chen','Ava Patel'][i];if(/status/i.test(k))return 'active';if(/deleted/i.test(k))return false;if(/amount|price|count|total|quantity/i.test(k))return 12*(i+1);if(/id$/i.test(k))return 101+i;return 'Sample '+(i+1)}
async function sandbox(b){
 if(busy)return
 busy=true;b.disabled=true;$('section').inert=true;logs=[];failed='';result=null
 try{
 if(reportMode()){result=await runReport(deny);return}
 const out=[]
 for(const op of plan){
 b.textContent='Testing '+op.path
 const fields=op.fields.length?op.fields:['sample_id','example_value']
 const rows=[0,1,2].map(i=>Object.fromEntries(fields.map(k=>[k,fake(k,i)])))
 const env=new Proxy({API_ORIGIN:new URL(op.host).origin},{get:(o,k)=>o[k]||'demo'})
 const mock=async url=>{
 if(deny)return new Response('{}',{status:403})
 const next=url.searchParams.has(op.page),more=op.page!=='single'&&!next
 const items=more?rows.slice(0,2):next?rows.slice(2):rows
 const data=op.root?{[op.root]:items}:items
 if(more&&op.root&&op.page==='cursor')data.response_metadata={next_cursor:'next'}
 if(more&&op.root&&op.page==='page_token')data.pagination={next_page_token:'next'}
 return new Response(JSON.stringify(data),{headers:more&&op.page==='page'?{Link:'<sample>; rel="next"'}:{}})
 }
 const testOp={...op,auth:'None',required:op.required.filter(x=>['query','header'].includes(x.in))}
 out.push(...await run([testOp],env,mock,s=>logs.push(s)))
 }
 result=out
 }catch(e){failed=e.message}
 finally{busy=false;$('section').inert=false;render()}
}
function showLogs(){dialog('Sandbox log','<pre>'+esc(logs.join('\n'))+'</pre>')}
function generated(){
 if(reportMode())return reportCode()
 const vars=[...new Set(plan.flatMap(o=>[...o.path.matchAll(/\{([^}]+)\}/g)].map(m=>m[1]).concat(o.required.map(p=>p.name))).map(k=>'PARAM_'+k.toUpperCase().replace(/[^A-Z0-9]/g,'_')))]
 return '// Node 20+ · Review the plan and host before supplying credentials.\n// Set API_ORIGIN to '+new URL(spec.base).origin+' and API_TOKEN if required.\n// Additional environment variables: '+(vars.join(', ')||'none')+'\n// Verify paging, scopes and response shape. No writes or scheduled tasks.\nconst plan = '+JSON.stringify(plan,null,2)+';\n'+run.toString()+'\nconst output = await run(plan, process.env);\nconsole.log(JSON.stringify(output,null,2));\n'
}
function code(){dialog('Generated connector','<p>Node.js. Check the API host and permissions before you run it.</p><pre>'+esc(generated())+'</pre>'+button('Download .mjs','download()'))}
async function saveFile(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function download(){saveFile('connector.mjs',generated(),'text/javascript')}
render()
