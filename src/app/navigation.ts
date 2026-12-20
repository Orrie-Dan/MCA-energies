import { createContext, useContext } from 'react'

export const PathContext = createContext('/')
export const usePathname = () => useContext(PathContext)

export function pushPage(url:string) {
  history.pushState(null, '', url)
  window.dispatchEvent(new Event('mca-navigate'))
}
