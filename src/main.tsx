import { canonicalPath, t, en } from './locale'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './global.css'
import { Modals } from './Nav'
import { PrintResume } from './Resume'
import { Page } from './Page'
import './print.css'

const path = canonicalPath
document.documentElement.lang = t('fr', 'en')
if (import.meta.env.DEV) {
  import('./metadata.json').then(({ default: metadata }) => {
    const entry = metadata[path as keyof typeof metadata] ?? metadata['/']
    const [title, summary] = en ? entry.en : entry.fr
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
