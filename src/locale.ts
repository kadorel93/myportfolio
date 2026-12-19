import routes from './routes.json'

// URLs determine the language, so links can be opened directly and shared.
const pathname = location.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/'
export const en = pathname === '/en' || pathname.startsWith('/en/')
export const t = (fr: string, english: string) => (en ? english : fr)
const pagePaths: Record<string, string> = routes
const anchors: Record<string, string> = { outils: 'tools', formation: 'education', competences: 'skills' }

function untranslate(map: Record<string, string>, value: string) {
  return Object.keys(map).find((key) => map[key] === value) ?? value
}
export const canonicalPath = en
  ? untranslate(pagePaths, pathname === '/en' ? '/en/' : pathname)
  : pathname
export const illustration = (name: string) => '/details/' + (en ? 'en/' : '') + name + '.svg'

export function localize(href: string, english = en) {
  const [path, id] = href.split('#')
  const route = english ? (pagePaths[path] ?? path) : path
  const anchor = english ? (anchors[id] ?? id) : id
  return route + (anchor ? '#' + anchor : '')
}

export function languageHref(english: boolean, hash: string, query = location.search) {
  const anchor = untranslate(anchors, hash.slice(1))
  const target = localize(canonicalPath + (anchor ? '#' + anchor : ''), english)
  const [path, id] = target.split('#')
  return path + query + (id ? '#' + id : '')
}
