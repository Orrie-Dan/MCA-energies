import {useEffect,useState} from 'react'
import {usePathname} from './navigation'
import type {Locale} from './catalogue'

export function LocaleLink({locale,bilingual}:{locale:Locale;bilingual:boolean}){
 const other=locale==='en'?'fr':'en'
 const pathname=usePathname()
 const [href,setHref]=useState(pathname.replace(/^\/(en|fr)\//,'/'+other+'/'))
 function paired(){
   const url=new URL(location.href)
   url.pathname=url.pathname.replace(/^\/(en|fr)\//,'/'+other+'/')
   return url.pathname+url.search+url.hash
 }
 useEffect(()=>{
   const sync=()=>setHref(paired())
   sync()
   window.addEventListener('hashchange',sync)
   window.addEventListener('popstate',sync)
   window.addEventListener('equipment-change',sync)
   return ()=>{
     window.removeEventListener('hashchange',sync)
     window.removeEventListener('popstate',sync)
     window.removeEventListener('equipment-change',sync)
   }
 },[locale,pathname])
 return <span className="locale">{bilingual ? <a hrefLang={other} lang={other} aria-label={other==='fr'?'FR - Français':'EN - English'} href={href} onClick={e=>{e.currentTarget.href=paired()}}>{other.toUpperCase()}</a>:locale.toUpperCase()}</span>
}

export function Navigation(){
 const pathname=usePathname()
 // The shell stays mounted between pages, so refresh what depends on the URL.
 useEffect(()=>{
  document.querySelectorAll<HTMLAnchorElement>('.menu-drawer-links a').forEach(link=>{
    if(link.pathname===location.pathname && !link.hash) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  })
  // Keep the selected product and unsent form fields when jumping on Contact.
  const shortcuts=document.querySelectorAll<HTMLAnchorElement>('#floating-actions a')
  const syncLinks=()=>shortcuts.forEach(link=>{
    link.search=link.pathname===location.pathname ? location.search : ''
  })
  syncLinks()
  window.addEventListener('equipment-change',syncLinks)
  window.addEventListener('popstate',syncLinks)
  return ()=>{
    window.removeEventListener('equipment-change',syncLinks)
    window.removeEventListener('popstate',syncLinks)
  }
 },[pathname])
 useEffect(()=>{
  // Keep the contact shortcuts within reach without covering text while reading.
  const bar = document.getElementById('floating-actions')
  if (!bar) return
  const phone = matchMedia('(max-width:767px)')
  let last = scrollY
  function updateBar(){
    if (!phone.matches || document.documentElement.hasAttribute('data-menu')) return
    const y = Math.max(0,scrollY)
    if (Math.abs(y-last)<12 && y>64) return
    bar.toggleAttribute('data-tucked', y>64 && y>last)
    last = y
  }
  window.addEventListener('scroll',updateBar,{passive:true})
  return ()=>{
    window.removeEventListener('scroll',updateBar)
    bar.removeAttribute('data-tucked')
  }
 },[pathname])
 useEffect(()=>{
  // One fixed toggle opens a glass drawer over the right half of the page.
  // html[data-menu] drives the CSS; the page underneath is made inert.
  const toggle=document.querySelector<HTMLButtonElement>('.menu-toggle')
  const menu=document.getElementById('mobile-links')
  const scrim=document.querySelector<HTMLElement>('.menu-scrim')
  if(!toggle||!menu)return
  const openLabel=toggle.getAttribute('aria-label')||'Menu'
  const closeLabel=toggle.dataset.closeLabel||'Close'
  const root=document.documentElement
  const page=Array.from(document.querySelectorAll<HTMLElement>('#main-content, #__next footer, .skip-main'))
  const isOpen=()=>root.dataset.menu==='open'
  let settle=0
  function hide(){
    if(!isOpen())return
    const returnFocus=menu.contains(document.activeElement)
    root.dataset.menu='closing'
    menu.inert=true
    page.forEach(el=>{el.inert=false})
    toggle.setAttribute('aria-expanded','false')
    toggle.setAttribute('aria-label',openLabel)
    if(returnFocus)toggle.focus({preventScroll:true})
    clearTimeout(settle)
    const done=()=>{if(root.dataset.menu==='closing')delete root.dataset.menu}
    settle=window.setTimeout(done,matchMedia('(prefers-reduced-motion: reduce)').matches?0:800)
  }
  function show(){
    clearTimeout(settle)
    root.dataset.menu='open'
    menu.inert=false
    page.forEach(el=>{el.inert=true})
    toggle.setAttribute('aria-expanded','true')
    toggle.setAttribute('aria-label',closeLabel)
    menu.focus({preventScroll:true})
  }
  const flip=()=>isOpen()?hide():show()
  function menuClick(e:Event){
    if((e.target as Element).closest('a,[data-menu-close]'))hide()
  }
  function menuKey(e:KeyboardEvent){
    if(!isOpen())return
    if(e.key==='Escape'){hide();toggle.focus();return}
    if(e.key!=='Tab')return
    const first=menu.querySelector<HTMLAnchorElement>('a[href]')
    if(e.shiftKey && (document.activeElement===first || document.activeElement===menu)){
      e.preventDefault()
      toggle.focus()
    } else if(!e.shiftKey && document.activeElement===toggle){
      e.preventDefault()
      first?.focus()
    }
  }
  toggle.addEventListener('click',flip)
  menu.addEventListener('click',menuClick)
  scrim?.addEventListener('click',hide)
  document.addEventListener('keydown',menuKey)
  return ()=>{
    toggle.removeEventListener('click',flip)
    menu.removeEventListener('click',menuClick)
    scrim?.removeEventListener('click',hide)
    document.removeEventListener('keydown',menuKey)
    clearTimeout(settle)
    page.forEach(el=>{el.inert=false})
    delete root.dataset.menu
  }
 },[])
 return null
}
