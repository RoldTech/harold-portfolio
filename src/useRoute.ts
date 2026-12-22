import { useEffect, useState } from 'react'

export type Route = 'home' | 'resources' | 'notfound'

/**
 * Tiny hash router (no extra dependency).
 *   ""  or "#section"  -> home page (plain anchors)
 *   "#/resources"      -> resources page
 *   any other "#/..."  -> 404 view
 */
export function parseRoute(hash: string): Route {
  if (!hash.startsWith('#/')) return 'home'
  const path = hash.slice(1).split('?')[0].replace(/\/+$/, '')
  return path === '/resources' ? 'resources' : 'notfound'
}

const read = (): Route => parseRoute(window.location.hash)

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
