import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'
import { catalogue } from '../src/app/catalogue.ts'
import { codes } from '../src/app/countries.ts'

const equipment = new Map(catalogue('en',false).map(item=>[item.id,item.name]))
const email = /^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/
const text = (v,n) => typeof v==='string' && v.trim() && v.length<=n && !/[\r\n\0]/.test(v)
const routes = ['dubai','abidjan']

export function settings(env) {
  if (env.MODE === 'preview') return {
    origin:'http://127.0.0.1:3196', preview:true,
    rules:{AE:'dubai',CI:'abidjan'},
    inbox:{dubai:'dubai@example.invalid',abidjan:'abidjan@example.invalid',fallback:'fallback@example.invalid'}
  }
  const {SITE_ORIGIN:origin,FROM:from,RESEND_API_KEY:key} = env
  const rules = JSON.parse(env.COUNTRY_ROUTES || '{}')
  const inbox = {dubai:env.DUBAI_INBOX,abidjan:env.ABIDJAN_INBOX,fallback:env.FALLBACK_INBOX}
  if (env.MODE!=='live' || !key || !origin?.startsWith('https://') || new URL(origin).origin!==origin ||
      ![from,...Object.values(inbox)].every(x=>email.test(x)) ||
      !Object.keys(rules).length || Object.entries(rules).some(([c,r])=>!codes.includes(c)||!routes.includes(r)))
    throw Error('Missing or invalid delivery configuration')
  return {origin,from,key,rules,inbox,preview:false}
}

async function deliver(config,mail,id) {
  if (config.preview) return
  const res = await fetch('https://api.resend.com/emails',{
    method:'POST',headers:{Authorization:'Bearer '+config.key,'Content-Type':'application/json','Idempotency-Key':id},
    body:JSON.stringify(mail),signal:AbortSignal.timeout(9000)
  })
  if (!res.ok || !(await res.json()).id) throw Error('Delivery rejected')
}

export function service(config,send=deliver) {
  const attempts = new Map()
  return createServer(async(req,res)=>{
    const reply=(code,status)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({status}))}
    if (req.url!=='/enquiries') return reply(404,'missing')
    if (req.headers.origin!==config.origin) return reply(403,'blocked')
    res.setHeader('Access-Control-Allow-Origin',config.origin)
    res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers','Content-Type')
    if (req.method==='OPTIONS') return reply(204,'')
    if (req.method!=='POST') return reply(405,'invalid')
    if (req.headers['content-type']?.split(';')[0]!=='application/json') return reply(415,'invalid')
    const now=Date.now()
    for(const [ip,entry] of attempts) if(entry.until<=now) attempts.delete(ip)
    const ip=req.socket.remoteAddress
    const entry=attempts.get(ip) || {until:now+60000,count:0}
    attempts.set(ip,entry)
    if(++entry.count>10) return reply(429,'limited')
    let data
    try {
      const chunks=[]
      let size=0
      for await(const chunk of req){
        size+=chunk.length
        if(size>24000) return reply(413,'invalid')
        chunks.push(chunk)
      }
      data=JSON.parse(Buffer.concat(chunks).toString())
    } catch {return reply(400,'invalid')}
    const {name,organisation,email:address,country,equipment:id='',message,website,requestId}=data||{}
    if(website || !text(name,100) || !text(organisation,160) || !text(address,254) ||
       !email.test(address) || !codes.includes(country) || (id!==''&&!equipment.has(id)) ||
       typeof message!=='string' || !message.trim() || message.length>4000 ||
       typeof requestId!=='string' || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(requestId))
      return reply(400,'invalid')
    const route=config.rules[country] || 'fallback'
    const mail={
      from:config.from,to:[config.inbox[route]],reply_to:address,
      subject:'MCA project enquiry / '+country,
      text:[name,organisation,address,country,equipment.get(id)||'General enquiry','',message].join('\n')
    }
    try {
      await send(config,mail,requestId)
      reply(202,config.preview?'preview':'accepted')
    } catch {reply(502,'failed')}
  })
}

if (import.meta.url===pathToFileURL(process.argv[1]).href) {
  const config=settings(process.env)
  service(config).listen(Number(process.env.PORT||3197),config.preview?'127.0.0.1':process.env.HOST||'127.0.0.1')
}
