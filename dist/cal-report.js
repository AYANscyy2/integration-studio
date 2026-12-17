async function connector({token,days,zero,fetcher=fetch,log=console.info,now=Date.now()}){
 if(!token)throw Error('Missing token')
 const start=now-days*86400000
 async function get(path,query={}){
  const u=new URL('https://api.calendly.com/'+path)
  u.search=new URLSearchParams(query)
  for(let n=0;n<3;n++){
   const res=await fetcher(u,{redirect:'error',headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000)})
   log(path+' · HTTP '+res.status)
   if(res.ok)return res.json()
   if((res.status===429||res.status>=500)&&n<2){
    const delay=Number(res.headers.get('Retry-After')??2**n)
    if(!Number.isFinite(delay)||delay>30)throw Error('Retry later')
    await new Promise(r=>setTimeout(r,delay*1000));continue
   }
   throw Error('HTTP '+res.status)
  }
 }
 const me=(await get('users/me')).resource
 if(!me?.current_organization)throw Error('Missing organization')
 async function pages(path,extra={}){
  const query={organization:me.current_organization,count:'100',...extra},all=[],seen=new Set()
  for(let n=0;n<1000;n++){
   const page=await get(path,query)
   if(!Array.isArray(page.collection)||!page.pagination)throw Error('Incomplete page')
   all.push(...page.collection)
   const next=page.pagination.next_page_token
   if(!next){if(page.pagination.next_page)throw Error('Missing token');return all}
   if(seen.has(next))throw Error('Repeated page')
   seen.add(next);query.page_token=next
  }
  throw Error('Page limit reached')
 }
 const members=await pages('organization_memberships')
 const users=new Map()
 for(const {user} of members){
  if(!user?.uri||!user.name)throw Error('Missing employee data')
  users.set(user.uri,{id:user.uri,name:user.name,count:0})
 }
 if(!members.some(m=>m.user.uri===me.uri&&['admin','owner'].includes(m.role)))throw Error('HTTP 403')
 const events=await pages('scheduled_events',{min_start_time:new Date(start).toISOString(),max_start_time:new Date(now).toISOString(),status:'active'})
 const seen=new Set()
 for(const e of events){
  if(e.status==='canceled')continue
  const date=Date.parse(e.start_time)
  if(e.status!=='active'||!Number.isFinite(date)||!e.uri||!e.event_memberships?.length)throw Error('Incomplete event')
  if(date<start||date>=now||seen.has(e.uri))continue
  seen.add(e.uri)
  for(const id of new Set(e.event_memberships.map(m=>m.user))){
   if(!users.has(id))throw Error('Unmatched host')
   users.get(id).count++
  }
 }
 return [...users.values()].filter(u=>!zero||!u.count)
}
function mock(now,role){return async u=>{
 const path=u.pathname.slice(1),reply=(data,status=200)=>new Response(JSON.stringify(data),{status})
 if(path==='users/me')return reply({resource:{uri:'u0',current_organization:'demo'}})
 if(role!=='admin')return reply({},403)
 const data=path==='organization_memberships'?['Maya Rao','Leo Chen','Sara Malik','Eli Kim','Ada Patel'].map((name,i)=>({role:i?'user':'admin',user:{name,uri:'u'+i}})):
 [[1,2,5,9,18,42],[2,10,21],[],[34,51],[3,8,12,14]].flatMap((list,i)=>list.map(d=>({uri:i+'-'+d,status:'active',start_time:new Date(now-d*86400000).toISOString(),event_memberships:[{user:'u'+i}]}))).concat({status:'canceled',event_memberships:[{user:'u2'}]})
 const n=Number(u.searchParams.get('page_token')),next=n+4
 return reply({collection:data.slice(n,next),pagination:{next_page_token:next<data.length?String(next):null}})
}}
