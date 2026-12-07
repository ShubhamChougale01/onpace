import type { ReactElement } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import CombinedServices from './pages/CombinedServices'
import Industries from './pages/Industries'
import { ServicePage } from './pages/ServicePage'
import Contact from './pages/Contact'
import Faqs from './pages/Faqs'
import Careers from './pages/Careers'
import Opportunities from './pages/Opportunities'
import ThankYou from './pages/ThankYou'
import { Blog, BlogPost } from './pages/Blog'
import CorporateResponsibility from './pages/CorporateResponsibility'
import PolicyPage from './pages/PolicyPage'
import { RequestFreight, Cart, Checkout, MyAccount, Login, Track } from './pages/Utility'
import NotFound from './pages/NotFound'
import { services } from './data/services'
import { landing } from './data/landing'
import { dataSecurity, aoda, privacy, terms } from './data/policies'

export const routes: { path: string; element: ReactElement }[] = [
  { path: '/', element: <Home /> },
  { path: '/about-us/', element: <About /> },
  { path: '/services/', element: <Services /> },
  { path: '/primary-services/', element: <CombinedServices kind="primary" /> },
  { path: '/for-your-need/', element: <CombinedServices kind="need" /> },
  { path: '/for-your-industry/', element: <Industries /> },
  ...[...services, ...landing].map((s) => ({ path: s.path, element: <ServicePage slug={s.slug} /> })),
  { path: '/careers/', element: <Careers /> },
  { path: '/current-opportunities/', element: <Opportunities /> },
  { path: '/contact-us/', element: <Contact /> },
  { path: '/faqs/', element: <Faqs /> },
  { path: '/corporate-responsibility/', element: <CorporateResponsibility /> },
  { path: '/data-security/', element: <PolicyPage doc={dataSecurity} /> },
  { path: '/multi-year-accessibility-plan-policy/', element: <PolicyPage doc={aoda} /> },
  { path: '/privacy-policy/', element: <PolicyPage doc={privacy} /> },
  { path: '/terms-condition/', element: <PolicyPage doc={terms} /> },
  { path: '/request-a-freight/', element: <RequestFreight /> },
  { path: '/trank-you/', element: <ThankYou /> },
  { path: '/cart/', element: <Cart /> },
  { path: '/checkout/', element: <Checkout /> },
  { path: '/my-account/', element: <MyAccount /> },
  { path: '/customer-login/', element: <Login /> },
  { path: '/track-your-order/', element: <Track /> },
  { path: '/blog/', element: <Blog /> },
  { path: '/blog/:slug/', element: <BlogPost /> },
  { path: '*', element: <NotFound /> },
]
