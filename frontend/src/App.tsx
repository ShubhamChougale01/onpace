import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { landingPaths, policySlugByPath, ROUTES, serviceSlugByPath } from './lib/routes'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Careers from './pages/Careers'
import { AdminGate } from './components/admin/AdminGate'
import { AdminLayout } from './components/admin/AdminLayout'
import About from './pages/About'
import CombinedServices from './pages/CombinedServices'
import ContactPage from './pages/ContactPage'
import DemoShell from './pages/DemoShell'
import Faqs from './pages/Faqs'
import CustomerLogin from './pages/CustomerLogin'
import FreightPage from './pages/FreightPage'
import Home from './pages/Home'
import Industries from './pages/Industries'
import MyAccount from './pages/MyAccount'
import Opportunities from './pages/Opportunities'
import NotFound from './pages/NotFound'
import PolicyPage from './pages/PolicyPage'
import ServicePage from './pages/ServicePage'
import ServicesHub from './pages/ServicesHub'
import StyleGuide from './pages/StyleGuide'
import ThankYou from './pages/ThankYou'
import TrackOrder from './pages/TrackOrder'
import AdminLogin from './pages/admin/AdminLogin'
import BlogEditor from './pages/admin/BlogEditor'
import BlogList from './pages/admin/BlogList'
import Dashboard from './pages/admin/Dashboard'
import JobForm from './pages/admin/JobForm'
import JobsList from './pages/admin/JobsList'
import Submissions from './pages/admin/Submissions'

/** Routes only — the Router and providers live in main.tsx (or the test wrapper). */
export default function App() {
  return (
    <Routes>
      <Route path="/style" element={<StyleGuide />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminGate><AdminLayout /></AdminGate>}>
        <Route index element={<Dashboard />} />
        <Route path="submissions" element={<Submissions />} />
        <Route path="blog" element={<BlogList />} />
        <Route path="blog/new" element={<BlogEditor />} />
        <Route path="blog/:id" element={<BlogEditor />} />
        <Route path="jobs" element={<JobsList />} />
        <Route path="jobs/new" element={<JobForm />} />
        <Route path="jobs/:id" element={<JobForm />} />
      </Route>
      <Route element={<Layout />}>
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.about} element={<About />} />
        <Route path={ROUTES.services} element={<ServicesHub />} />
        <Route path={ROUTES.primary} element={<CombinedServices path={ROUTES.primary} group="primary" withFaqs sub="Same-day, next-day, rush and dedicated courier — pick the speed that fits the shipment." />} />
        <Route path={ROUTES.need} element={<CombinedServices path={ROUTES.need} group="need" sub="Final mile, home, e-commerce, mid-mile, white-glove, sortation and warehousing — built around what you need to move." />} />
        <Route path={ROUTES.industry} element={<Industries />} />
        {Object.entries(serviceSlugByPath).map(([path, slug]) => (
          <Route key={path} path={path} element={<ServicePage slug={slug} path={path} landing={landingPaths.has(path)} />} />
        ))}
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.freight} element={<FreightPage />} />
        <Route path={ROUTES.thankYou} element={<ThankYou />} />
        <Route path={ROUTES.login} element={<CustomerLogin />} />
        <Route path={ROUTES.track} element={<TrackOrder />} />
        <Route path={ROUTES.account} element={<MyAccount />} />
        <Route path={ROUTES.faqs} element={<Faqs />} />
        <Route path={ROUTES.cart} element={<DemoShell path={ROUTES.cart} />} />
        <Route path={ROUTES.checkout} element={<DemoShell path={ROUTES.checkout} />} />
        {Object.entries(policySlugByPath).map(([path, slug]) => (
          <Route key={path} path={path} element={<PolicyPage slug={slug} path={path} />} />
        ))}
        <Route path={ROUTES.blog} element={<Blog />} />
        <Route path={ROUTES.careers} element={<Careers />} />
        <Route path={ROUTES.opportunities} element={<Opportunities />} />
        <Route path="/blog/:slug/" element={<BlogPost />} />
        <Route path={ROUTES.legacyThankYou} element={<Navigate to={ROUTES.thankYou} replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
