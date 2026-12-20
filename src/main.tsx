import { canonicalPath, lang, localize } from './locale'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './global.css'
import { Modals } from './Nav'
import { PrintResume } from './Resume'
import { Page } from './Page'
import './print.css'

const path = canonicalPath
document.documentElement.lang = lang
// Bookmarks from the French homepage can still point to /#formation, etc.
if (path === '/' && lang === 'en' && location.hash) {
  const hash = localize(location.hash)
  if (hash !== location.hash) history.replaceState(history.state, '', hash)
}
if (import.meta.env.DEV) {
  import('./metadata.json').then(({ default: metadata }) => {
    const entry = metadata[path as keyof typeof metadata] ?? metadata['/']
    const [title, summary] = entry[lang]
    if (path !== '/') document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', summary)
  })
}
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <Page />
    <Modals />
    <PrintResume onDemand={path !== '/cv'} />
  </MotionConfig>,
)
