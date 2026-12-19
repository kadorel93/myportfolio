import { canonicalPath as path } from './locale'
import { Header } from './Nav'
import { ResumePage } from './Resume'
import Details, { detailPaths } from './Details'
import { Dashboard } from './Dashboard'
import { Home, Footer } from './Home'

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

export function Page() {
  return (
    <>
      <Header />
      {page}
      <Footer />
    </>
  )
}
