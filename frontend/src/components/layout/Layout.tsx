import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import CookieBanner from './CookieBanner'
import Footer from './Footer'
import Header from './Header'
import { SiteSchema } from './SiteSchema'

/** Scrolls to a #hash target (e.g. industry anchors, once it exists) or to the top on route change, and moves focus to <main>. */
function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) {
      // The target may render after API data arrives, so retry for up to ~4 s.
      let tries = 0
      const t = window.setInterval(() => {
        const el = document.getElementById(hash.slice(1))
        if (el || ++tries > 40) {
          window.clearInterval(t)
          el?.scrollIntoView()
        }
      }, 100)
      return () => window.clearInterval(t)
    }
    if (key === 'default') return // (initial entry) first load: leave focus at the top so the skip link is the first tab stop
    window.scrollTo?.(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash, key])
  return null
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="print:hidden sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-surface focus:p-3 focus:font-semibold">Skip to main content</a>
      <RouteEffects />
      <SiteSchema />
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[60vh] outline-none">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}
