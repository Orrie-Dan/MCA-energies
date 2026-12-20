import {createHash} from 'node:crypto'

// Drafts hold only the fields that differ from the live content. Everything
// else is read from the live file, so an old or partial draft can never blank
// or roll back text that nobody edited.
export const FORMAT=2
const fields=['name','application','alt']
const filled=value=>typeof value==='string' && value.trim()!==''
const limit=(value,max,message)=>{if(value.length>max)throw Error(message)}

export const revision=text=>createHash('sha256').update(text).digest('hex')

/** Live content with every filled value of `edits` on top. Blank or missing values keep the live text. */
export function merge(live,edits,{ids,keys=[]}){
  const result={cards:{},fr:{...live.fr},documents:live.documents,images:{...live.images},nativeApproved:false}
  for(const key of new Set([...Object.keys(live.fr),...keys])){
    const value=edits?.fr?.[key]
    if(!filled(value))continue
    limit(value.trim(),3000,'Text too long')
    if(value.trim()!==live.fr[key]?.trim())result.fr[key]=value.trim()
  }
  for(const id of new Set([...Object.keys(live.cards),...ids])){
    const item=result.cards[id]={en:{...live.cards[id]?.en},fr:{...live.cards[id]?.fr}}
    for(const locale of ['en','fr'])for(const field of fields){
      const value=edits?.cards?.[id]?.[locale]?.[field]
      if(!filled(value))continue
      limit(value.trim(),800,'Card text too long')
      if(value.trim()!==item[locale][field]?.trim())item[locale][field]=value.trim()
    }
  }
  for(const id of ids)if(filled(edits?.images?.[id]))result.images[id]=edits.images[id]
  return result
}

/** The part of `data` that differs from the live content, as stored in draft.json. */
export function changes(live,data){
  const differing=(now={},before={})=>Object.fromEntries(Object.entries(now).filter(([key,value])=>value!==before[key]))
  const draft={format:FORMAT,cards:{},fr:differing(data.fr,live.fr),images:differing(data.images,live.images)}
  for(const [id,card] of Object.entries(data.cards)){
    const en=differing(card.en,live.cards[id]?.en),fr=differing(card.fr,live.cards[id]?.fr)
    if(Object.keys(en).length||Object.keys(fr).length)draft.cards[id]={en,fr}
  }
  return draft
}
