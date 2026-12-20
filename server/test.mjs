import assert from 'node:assert/strict'
import { settings,service } from './enquiries.mjs'
import { codes } from '../src/app/countries.ts'
assert.equal(new Set(codes).size,249)
assert.throws(()=>settings({MODE:'live'}))
const config=settings({MODE:'preview'})
const inbox=[]
let reject=false
const server=service(config,async(_,mail,id)=>{
  if(reject) throw Error()
  inbox.push({mail,id})
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const payload={name:'Sample',organisation:'Review',email:'test@example.invalid',message:'Example project',equipment:'container',country:'AE',requestId:crypto.randomUUID()}
const post=async(data,origin=config.origin)=>fetch('http://127.0.0.1:'+server.address().port+'/enquiries',{
  method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({...payload,...data})
})
try{
  for(const [country,target] of [['AE','dubai'],['CI','abidjan'],['FR','fallback']]){
    const res=await post({country,requestId:crypto.randomUUID()})
    assert.equal(res.status,202)
    assert.equal((await res.json()).status,'preview')
    const {mail}=inbox.at(-1)
    assert.equal(mail.to[0],config.inbox[target])
    assert.equal(mail.reply_to,payload.email)
    assert.match(mail.text,/Containerised/)
  }
  assert.equal((await post({},'https://example.invalid')).status,403)
  for(const data of [{country:''},{email:'bad'},{equipment:'unknown'},{website:'spam'},{message:' '}]){
    assert.equal((await post(data)).status,400)
  }
  reject=true
  assert.equal((await post({})).status,502)
  reject=false
  assert.equal((await post({})).status,202)
  assert.equal((await post({})).status,429)
  assert.equal(inbox.length,4)
  console.log('Three simulated inboxes, reply-to, validation, origin, spam, failure, retry and rate limiting passed')
}finally{server.close()}
