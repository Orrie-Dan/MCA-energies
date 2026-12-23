import { catalogue, type Locale } from './catalogue'
import content from '../../content/site.json'
import groups from '../../content/strings.json'
declare const __PUBLIC_FILES__: string[]
const files = new Set(__PUBLIC_FILES__)

export type PageProps = {params:{locale:Locale}}
export const review=process.env.MCA_REVIEW==='1' || process.env.NODE_ENV==='development'
export const bilingual=review || content.nativeApproved
export function documentUrl(locale:Locale,id:string) {
 const doc=content.documents[locale+'/'+id]
 if (!doc?.approved || !/^[\w-]+\.pdf$/.test(doc.filename)) return
 const path='/datasheets/'+locale+'/'+doc.filename
 return files.has(path)?path:undefined
}
export function local(locale: Locale) {
 if (locale!=='en' && (locale!=='fr'||!bilingual)) throw new Error('Unknown language')
 const t=(value:string):string=>locale==='fr' ? content.fr[value] || value : value
 const words:Record<string,Record<string,string>>={shell:{},office:{},form:{}}
 for (const [value,group] of Object.entries(groups)){
   if(words[group]) words[group][value]=t(value)
 }
 const items=catalogue('en',review).map(item=>{
   const edit=content.cards[item.id]||{}
   const field=(key:string)=> locale==='fr' ? edit.fr?.[key]||edit.en?.[key]||item[key] : edit.en?.[key]||item[key]
   return {...item,edited:!!(edit[locale]?.application || edit.en?.application),image:content.images[item.id]||item.image,name:field('name'),application:field('application'),alt:field('alt'),renderAlt:t(item.renderAlt),render:'/equipment/'+item.id,model:files.has('/equipment/3d/'+item.id+'.glb')?'/equipment/3d/'+item.id+'.glb':undefined,
     specs:item.specs.map(spec=>({...spec,label:t(spec.label),value:typeof spec.value==='string'?t(spec.value):spec.value}))}
 })
 return {locale,base:'/'+locale+'/',review,t,words,items}
}
