import { useState } from 'react'
import records from '../../content/news.json'
import { local, review, type PageProps } from './local'
import type { Locale } from './catalogue'
import './news.css'

type Article=typeof records[number]
export const articles=records.filter(a=>review || a.approved).sort((a,b)=>b.date.localeCompare(a.date))
const label=(l:Locale)=>l==='fr'?'Actualités et analyses':'News & insights'

function Byline({a,l}:{a:Article,l:Locale}) {
  return <span className="news-meta">
    {!a.approved && <em>{l==='fr'?'Aperçu':'Preview'}</em>}
    {a[l][0]} · <time dateTime={a.date}>{new Date(a.date).toLocaleDateString(l==='fr'?'fr-FR':'en-GB',{dateStyle:'medium',timeZone:'UTC'})}</time>
  </span>
}

function Cards({items,l}:{items:Article[],l:Locale}) {
  return <div className="news-grid">{items.map(a=>
    <a className="news-card" key={a.slug} href={'/'+l+'/news/'+a.slug+'/'}>
      <img src={a.image} alt="" loading="lazy"/>
      <Byline a={a} l={l}/>
      <h3>{a[l][1]}</h3>
    </a>)}</div>
}

export function Latest({locale:l}:{locale:Locale}) {
  if(!articles.length) return null
  return <section className="latest">
    <small>{label(l)}</small>
    <h2>{l==='fr'?'Les dernières actualités de MCA':'Latest from MCA'}</h2>
    <Cards l={l} items={articles.slice(0,3)}/>
    <a href={'/'+l+'/news/'}>{l==='fr'?'Toutes les actualités':'All news & insights'}</a>
  </section>
}

function News({params:{locale:l},article}:{article?:Article} & PageProps){
  const {base,t}=local(l)
  const [filter,setFilter]=useState('')
  const lead=article || articles[0]
  const [,title,summary,...body]=lead[l]
  const url=base+'news/'
  const more=articles.filter(a=>a!==lead)
  return <div className="mca-inner ip-news">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a>
    <div className="wrap inner">
      <section className="intro split">
        <div>
          <a href={base}>{t('Home')}</a> / {article?<a href={url}>{label(l)}</a>:label(l)}
          <h1>{article?title:label(l)}</h1>
          <Byline a={lead} l={l}/>
          {!article && <h2><a href={url+lead.slug+'/'}>{title} ↗︎</a></h2>}
          <p>{summary}</p>
        </div>
        <img src={lead.image} alt=""/>
      </section>
      {article?<article className="news-copy">
        {body.map(p=><p key={p}>{p}</p>)}
        <a href={url}>← {label(l)}</a>
      </article>:more.length>0 && <section className="line">
        <div className="news-filters">{['',...new Set(articles.map(a=>a[l][0]))].map(c=>
          <button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c || (l==='fr'?'Tout':'All')}</button>)}</div>
        <Cards l={l} items={filter?articles.filter(a=>a[l][0]===filter):more}/>
      </section>}
    </div>
  </div>
}

function page(article?:Article){
  return {
    default:(props:PageProps)=><News {...props} article={article}/>,
    generateMetadata:({params:{locale:l}}:PageProps)=>({
      title:(article?.[l][1] || label(l))+' | MCA Energies',
      description:(article || articles[0])[l][2]
    })
  }
}
export const newsPages=articles.length?Object.fromEntries([
  ['news/',page()],...articles.map(a=>['news/'+a.slug+'/',page(a)])
]):{}
