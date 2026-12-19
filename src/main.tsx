import { canonicalPath, t, en } from './locale'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './global.css'
import { Header, Modals } from './Nav'
import { ResumePage, PrintResume } from './Resume'
import Details, { detailPaths } from './Details'
import { Dashboard } from './Dashboard'
import { Home, Footer } from './Home'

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
const page =
  path === '/tableau-de-bord' ? (
    <Dashboard />
  ) : path === '/cv' ? (
    <ResumePage />
  ) : detailPaths.includes(path) ? (
    <Details path={path} />
  ) : (
    <Home />
  )
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <Header />
    {page}
    <Footer />
    <Modals />
    <PrintResume onDemand={path === '/'} />
  </MotionConfig>,
)
