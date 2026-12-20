import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import { App, paths, route } from './App'

export { paths }
export function render(path:string) {
  const { title, description, params } = route(path)!
  const metadata = renderToStaticMarkup(<><title>{title}</title><meta name="description" content={description}/></>)
  return { lang:params.locale, metadata, html:renderToString(<App initialPath={path}/>) }
}
