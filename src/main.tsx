import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, paths } from './App'
import './app/globals.css'
import './app/capture/ditto.css'
import './app/style.css'
import './app/industrial-pages.css'

const root = document.getElementById('root')!
const path = location.pathname
if (path === '/' || paths.includes(path + '/')) {
  location.replace((path === '/' ? '/en/' : path + '/') + location.search + location.hash)
} else {
  const app = <App initialPath={path}/>
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
