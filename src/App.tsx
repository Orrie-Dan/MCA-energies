import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Frame } from './app/capture/frame'
import { PathContext } from './app/navigation'
import { bilingual } from './app/local'
import type { Locale } from './app/catalogue'
import * as home from './app/[locale]/page'
import * as solutions from './app/[locale]/solutions/page'
import * as equipment from './app/[locale]/equipment/page'
import * as about from './app/[locale]/about/page'
import * as contact from './app/[locale]/contact/page'

import { newsPages } from './app/news'
import * as projects from './app/projects'

const pages:Record<string,typeof about> = { ...newsPages, '':home, 'solutions/':solutions, 'equipment/':equipment, 'about/':about, 'contact/':contact }
if (projects.hasProjects) pages['projects/'] = projects
const locales:Locale[] = bilingual ? ['en','fr'] : ['en']
export const paths = locales.flatMap(locale => Object.keys(pages).map(slug => '/' + locale + '/' + slug))

export function route(path:string) {
  if (!paths.includes(path)) return null
  const locale = path.split('/')[1] as Locale
  const page = pages[path.slice(4) as keyof typeof pages]
  const params = {locale}
  return { Page:page.default, params, ...page.generateMetadata({params}) }
}

export function App({initialPath}:{initialPath:string}) {
  const [path, setPath] = useState(initialPath)
  const current = route(path)
  useLayoutEffect(() => {
    // Commit before the browser restores scroll on history traversal.
    const sync = () => flushSync(() => setPath(location.pathname))
    window.addEventListener('popstate', sync)
    window.addEventListener('mca-navigate', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('mca-navigate', sync)
    }
  }, [])
  useLayoutEffect(() => {
    if (!current) return
    document.documentElement.lang = current.params.locale
    document.title = current.title
    document.querySelector('meta[name=description]')?.setAttribute('content', current.description)
  }, [path])
  if (!current) return <a href="/en/">MCA Energies</a>
  const {Page,params} = current
  return <PathContext.Provider value={path}>
    <Frame locale={params.locale}><Page params={params}/></Frame>
  </PathContext.Provider>
}
