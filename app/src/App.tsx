import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import { routes } from './routes'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} key={pathname} className="page-enter outline-none">
        <Routes>
          {routes.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}
