import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {randomUUID} from 'node:crypto'
import sharp from 'sharp'
import {catalogue} from '../src/app/catalogue.ts'
import {solutions,models,offices} from '../src/app/content.ts'
import {FORMAT,changes,merge,revision} from './content-merge.mjs'

const work='references/editor'
const load=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const write=(file,data)=>{
  fs.writeFileSync(file+'.tmp',JSON.stringify(data,null,2))
  fs.renameSync(file+'.tmp',file)
}
const strings=load('content/strings.json')
for (const s of solutions) for(const k of ['title','summary','detail','alt']) strings[s[k]]='Solutions'
for (const v of models.flat()) strings[v]='Delivery'
for (const o of offices) strings[o.role]='Offices'
const products=catalogue('en',true)
for(const p of products) for(const s of p.specs){
  strings[s.label]='Specifications'
  if(typeof s.value==='string') strings[s.value]='Specifications'
}
const docs=['profile',...products.map(p=>p.id)].flatMap(id=>['en','fr'].map(l=>l+'/'+id))
const cards=products.map(({name,id,alt,application,image})=>({name,id,alt,application,image}))
for (const dir of ['history','media','stage']) fs.mkdirSync(work+'/'+dir,{recursive:true})
const live='content/site.json',draft=work+'/draft.json'
const history=()=>fs.readdirSync(work+'/history').filter(n=>/^\d+\.json$/.test(n)).sort().reverse()
const shape={ids:cards.map(c=>c.id),keys:Object.keys(strings)}
const liveRevision=()=>revision(fs.readFileSync(live,'utf8'))
// Older drafts copied every field, so edits cannot be told from stale text. Keep the file, but do not load it.
if(fs.existsSync(draft)&&load(draft).format!==FORMAT){
  const aside=work+'/draft-old-'+Date.now()+'.json'
  fs.renameSync(draft,aside)
  console.warn('Old draft set aside as '+aside+'. The editor starts from the live content.')
}
const read=()=>merge(load(live),fs.existsSync(draft)?load(draft):{},shape)
const port=Number(process.env.EDITOR_PORT)||3198
const origin='http://127.0.0.1:'+port
const env={...process.env,MCA_REVIEW:'1',NEXT_PUBLIC_ENQUIRY_URL:'http://127.0.0.1:3197/enquiries',NEXT_PUBLIC_ENQUIRY_PREVIEW:'1'}
let locked=false
function validate(edits){
  const data=merge(load(live),edits,shape)
  for(const image of Object.values(data.images))
    if(!/^edit-[a-f0-9-]{36}$/.test(image)||!fs.existsSync(work+'/media/'+image+'.webp'))throw Error('Missing photo')
  return data
}
const unchanged=seen=>{if(seen!==liveRevision())throw Error('The live content changed since this page was opened. Copy any unsaved text, then reload the editor.')}
async function build(data,publish,seen){
  const dir=work+'/stage'
  // Only the private staging copy is changed until the candidate passes.
  for(const name of ['src','content','public','package.json','vite.config.mjs','index.html','scripts','tsconfig.json','postcss.config.mjs'])
    fs.cpSync(name,dir+'/'+name,{recursive:true})
  write(dir+'/'+live,data)
  for(const image of Object.values(data.images))fs.copyFileSync(work+'/media/'+image+'.webp',dir+'/public/'+image+'.webp')
  await new Promise((resolve,reject)=>{
    const log=fs.openSync(work+'/build.log','w')
    const child=spawn(process.execPath,['scripts/build.mjs'],{
      cwd:dir,env,windowsHide:true,stdio:['ignore',log,log]
    })
    fs.closeSync(log)
    child.on('error',reject)
    child.on('exit',code=>code?reject(Error('Build failed. See references/editor/build.log')):resolve())
  })
  for(const lang of ['en','fr'])for(const page of ['','about','solutions','equipment','contact'])
    if(!fs.existsSync(dir+'/out/'+lang+'/'+page+'/index.html'))throw Error('Missing route')
  if(!publish)return
  unchanged(seen)
  const stamp=Date.now()
  write(work+'/history/'+stamp+'.json',load(live))
  for(const image of Object.values(data.images))fs.copyFileSync(work+'/media/'+image+'.webp','public/'+image+'.webp')
  const backup=work+'/previous-'+stamp
  fs.cpSync(dir+'/out',work+'/next-'+stamp,{recursive:true})
  fs.renameSync('out',backup)
  try{
    fs.renameSync(work+'/next-'+stamp,'out')
    write(live,data)
  }catch(error){
    if(fs.existsSync('out'))fs.renameSync('out',work+'/rejected-'+stamp)
    fs.renameSync(backup,'out')
    throw error
  }
}
const inventory=[
  ...Object.entries(strings).map(([value,group])=>[group,value]),
  ...cards.flatMap(item=>['name','application','alt'].map(key=>[item.id+' '+key,item[key]])),
  ...docs.map(id=>['PDF',id])
]
fs.writeFileSync('docs/native-copy.csv','\uFEFFSection,Source,Native French,Approval\n'+inventory.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')+',,').join('\n'))
const editor=http.createServer(async(req,res)=>{
  const respond=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
  if(req.headers.host!=='127.0.0.1:'+port)return respond(403,{})
  if(req.method==='GET' && /^\/photo\/[a-z0-9-]+$/.test(req.url)){
    const image=req.url.slice(7)
    const file=(image.startsWith('edit-')?work+'/media/':'public/')+image+'.webp'
    if(!fs.existsSync(file))return respond(404,{})
    res.writeHead(200,{'Content-Type':'image/webp'})
    return res.end(fs.readFileSync(file))
  }
  if(req.method==='GET' && req.url==='/'){
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Frame-Options':'DENY'})
    return res.end(fs.readFileSync('server/editor.html'))
  }
  if(req.method==='GET' && req.url==='/data')return respond(200,{data:read(),revision:liveRevision(),strings,cards,docs,history:history()})
  if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return respond(403,{})
  if(locked)return respond(409,{error:'Another operation is running'})
  locked=true
  try{
    let body=''
    req.setEncoding('utf8')
    for await(const chunk of req){body+=chunk;if(body.length>12500000)throw Error('Upload exceeds 8 MB')}
    const payload=JSON.parse(body)
    if(req.url==='/photo'){
      const image='edit-'+randomUUID()
      const source=sharp(Buffer.from(payload.photo,'base64'),{limitInputPixels:32000000})
      if(!['png','jpeg','webp'].includes((await source.metadata()).format))throw Error('Choose PNG, JPEG or WebP')
      await source.rotate().resize(760,504).webp({quality:85}).toFile(work+'/media/'+image+'.webp')
      return respond(200,{image})
    }
    if(req.url==='/restore'){
      if(!history().includes(payload.version))throw Error('Unknown revision')
      const current=load(live)
      write(draft,changes(current,merge(current,load(work+'/history/'+payload.version),shape)))
    }else{
      if(!['/save','/preview','/publish'].includes(req.url))throw Error('Unsupported action')
      unchanged(payload.revision)
      const data=validate(payload)
      write(draft,changes(load(live),data))
      if(req.url!=='/save'){
        await build(data,req.url==='/publish',payload.revision)
        // Published edits are live now, so the draft has nothing left to hold.
        if(req.url==='/publish')write(draft,changes(data,data))
      }
    }
    respond(200,{ok:true})
  }catch(err){respond(400,{error:err.message})}
  finally{locked=false}
})
if(!process.argv.includes('--inventory'))editor.listen(port,'127.0.0.1')

