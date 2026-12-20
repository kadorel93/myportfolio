import routes from './routes.json'

export const languages = ['fr', 'en', 'es', 'pt'] as const
export type Language = (typeof languages)[number]

const pathname = location.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/'
export const lang: Language = languages.find((code) => pathname.split('/')[1] === code) ?? 'fr'
export const t = (fr: string, en: string, es: string, pt: string) => ({ fr, en, es, pt })[lang]

export const resultsLabel = t('Mes résultats', 'My results', 'Mis resultados', 'Meus resultados')

// French paths and anchors are the internal keys, regardless of the active language.
type PathMap = Record<string, Record<Exclude<Language, 'fr'>, string>>
const pagePaths: PathMap = routes
const anchors: PathMap = {
  outils: { en: 'tools', es: 'herramientas', pt: 'ferramentas' },
  formation: { en: 'education', es: 'formacion', pt: 'formacao' },
  competences: { en: 'skills', es: 'competencias', pt: 'competencias' },
}

function original(map: PathMap, value: string) {
  if (lang === 'fr') return value
  return Object.keys(map).find((key) => map[key][lang] === value) ?? value
}

export const canonicalPath = original(pagePaths, pathname === '/' + lang ? pathname + '/' : pathname)
export const illustration = (name: string) =>
  '/details/' + (lang === 'fr' ? '' : lang + '/') + name + '.svg'

export function localize(href: string, target: Language = lang) {
  if (target === 'fr') return href
  const [path, id] = href.split('#')
  const route = pagePaths[path]?.[target] ?? path
  const anchor = anchors[id]?.[target] ?? id
  return route + (anchor ? '#' + anchor : '')
}

export function languageHref(target: Language, hash: string, query = location.search) {
  const anchor = original(anchors, hash.slice(1))
  const [path, id] = localize(canonicalPath + (anchor ? '#' + anchor : ''), target).split('#')
  return path + query + (id ? '#' + id : '')
}
