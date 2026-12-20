// Regression tests for drafts. They run the real editor in a temporary
// workspace with a copy of the content, so nothing here touches the project.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {test} from 'node:test'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('..',import.meta.url))
const json=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const site=json(root+'/content/site.json')
const total=Object.keys(site.fr).length
const emptyCards=Object.fromEntries(Object.keys(site.cards).map(id=>[id,{en:{},fr:{}}]))
const sampleKey='Home',otherKey='Solutions'
let nextPort=3400+process.pid%500

async function editor(t,{draft,live=site,history}={}){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mca-editor-'))
  for(const name of ['content','docs','server','references/editor/history'])fs.mkdirSync(path.join(dir,name),{recursive:true})
  fs.copyFileSync(root+'/content/strings.json',dir+'/content/strings.json')
  fs.copyFileSync(root+'/server/editor.html',dir+'/server/editor.html')
  const put=(name,data)=>fs.writeFileSync(path.join(dir,name),JSON.stringify(data,null,2))
  put('content/site.json',live)
  if(draft)put('references/editor/draft.json',draft)
  if(history)put('references/editor/history/1.json',history)
  const port=nextPort++,origin='http://127.0.0.1:'+port
  const child=spawn(process.execPath,[root+'/server/editor.mjs'],{cwd:dir,env:{...process.env,EDITOR_PORT:port},stdio:'ignore',windowsHide:true})
  t.after(async()=>{
    const gone=new Promise(resolve=>child.once('exit',resolve))
    if(child.exitCode===null){child.kill();await gone}
    fs.rmSync(dir,{recursive:true,force:true})
  })
  const open=async()=>(await fetch(origin+'/data')).json()
  for(let i=0;;i++){
    try{await open();break}catch(error){if(i>100||child.exitCode!==null)throw error;await new Promise(r=>setTimeout(r,100))}
  }
  const post=async(action,body)=>{
    const res=await fetch(origin+'/'+action,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)})
    return {status:res.status,...await res.json()}
  }
  return {dir,open,post,put,draft:()=>json(dir+'/references/editor/draft.json'),files:()=>fs.readdirSync(dir+'/references/editor')}
}
const same=(data,expected=site)=>{
  assert.deepEqual(data.fr,expected.fr)
  assert.deepEqual(data.cards,expected.cards)
}

test('opens with the live bilingual content and keeps every text on save',async t=>{
  const e=await editor(t)
  const {data,revision,strings}=await e.open()
  same(data)
  assert.equal(Object.keys(data.fr).length,total)
  assert.deepEqual(Object.keys(data.fr).filter(key=>!(key in strings)),[],'every French text has a field in the editor')
  assert.equal((await e.post('save',{...data,revision})).status,200)
  same((await e.open()).data)
  assert.deepEqual(e.draft().fr,{},'an unedited save stores no changes')
  assert.deepEqual(json(e.dir+'/content/site.json'),site,'saving does not touch the live file')
})

test('an outdated empty draft is set aside and the live content loads',async t=>{
  const e=await editor(t,{draft:{cards:emptyCards,fr:{},documents:{},images:{},nativeApproved:false}})
  same((await e.open()).data)
  assert.ok(!e.files().includes('draft.json'))
  assert.equal(e.files().filter(name=>name.startsWith('draft-old-')).length,1,'the old draft is kept')
})

test('an outdated full draft cannot roll back newer translations',async t=>{
  const old=structuredClone(site)
  for(const key in old.fr)old.fr[key]='Ancien texte'
  const e=await editor(t,{draft:old})
  same((await e.open()).data)
})

test('a partial draft keeps its edit and the live text everywhere else',async t=>{
  const e=await editor(t,{draft:{format:2,fr:{[sampleKey]:'Page d’accueil',[otherKey]:'  '},cards:{dual:{fr:{name:'Nom modifié',application:''}}}}})
  const expected=structuredClone(site)
  expected.fr[sampleKey]='Page d’accueil'
  expected.cards.dual.fr.name='Nom modifié'
  const {data,revision}=await e.open()
  same(data,expected)
  assert.equal((await e.post('save',{...data,revision})).status,200)
  assert.deepEqual(e.draft().fr,{[sampleKey]:'Page d’accueil'})
  same((await e.open()).data,expected)
})

test('a draft stays current when other live texts change later',async t=>{
  const e=await editor(t,{draft:{format:2,fr:{[sampleKey]:'Page d’accueil'},cards:{},images:{}}})
  const newer=structuredClone(site)
  newer.fr[otherKey]='Texte plus récent'
  e.put('content/site.json',newer)
  const {data}=await e.open()
  assert.equal(data.fr[otherKey],'Texte plus récent')
  assert.equal(data.fr[sampleKey],'Page d’accueil')
})

test('blank, missing and null values never erase text',async t=>{
  const e=await editor(t)
  const {revision}=await e.open()
  const blank=Object.fromEntries(Object.keys(site.fr).map(key=>[key,'']))
  for(const body of [{fr:blank,cards:emptyCards,images:{}},{fr:{[sampleKey]:null}},{}]){
    assert.equal((await e.post('save',{...body,revision})).status,200)
    same((await e.open()).data)
  }
})

test('a French text missing from strings.json is still preserved',async t=>{
  const live=structuredClone(site)
  live.fr['Unlisted sentence']='Phrase non répertoriée'
  const e=await editor(t,{live})
  const {data,revision}=await e.open()
  delete data.fr['Unlisted sentence']
  await e.post('save',{...data,revision})
  assert.equal((await e.open()).data.fr['Unlisted sentence'],'Phrase non répertoriée')
})

test('a page opened before the live content changed cannot save',async t=>{
  const e=await editor(t)
  const {data,revision}=await e.open()
  const newer=structuredClone(site)
  newer.fr[sampleKey]='Texte plus récent'
  e.put('content/site.json',newer)
  for(const stale of [revision,undefined]){
    const res=await e.post('save',{...data,revision:stale})
    assert.equal(res.status,400)
    assert.match(res.error,/reload/)
  }
  same((await e.open()).data,newer)
})

test('restoring a sparse revision brings back its texts without erasing others',async t=>{
  const e=await editor(t,{history:{cards:emptyCards,fr:{[sampleKey]:'Ancien accueil'},documents:{},images:{},nativeApproved:false}})
  assert.equal((await e.post('restore',{version:'1.json'})).status,200)
  const expected=structuredClone(site)
  expected.fr[sampleKey]='Ancien accueil'
  same((await e.open()).data,expected)
})
