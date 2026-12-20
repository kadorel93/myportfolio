import routes from './routes.json'

export const languages = ['fr', 'en', 'es', 'pt'] as const
export type Language = (typeof languages)[number]

const pathname = location.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/'
// English owns the root. Existing unprefixed project and CV URLs stay French.
const prefix = pathname.split('/')[1]
export const lang: Language = pathname === '/' ? 'en' : languages.find((code) => prefix === code) ?? 'fr'
export const t = (fr: string, en: string, es: string, pt: string) => ({ fr, en, es, pt })[lang]

export const resultsLabel = t('Mes résultats', 'My results', 'Mis resultados', 'Meus resultados')

// Original French paths and anchors remain the internal keys.
type PathMap = Record<string, Partial<Record<Language, string>>>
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

// All localized homepages, including the old /en/ address, share the same key.
export const canonicalPath = pathname === '/' + lang ? '/' : original(pagePaths, pathname)
export const illustration = (name: string) =>
  '/details/' + (lang === 'fr' ? '' : lang + '/') + name + '.svg'

export function localize(href: string, target: Language = lang) {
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
