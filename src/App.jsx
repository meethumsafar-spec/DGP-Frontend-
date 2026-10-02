import React, { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Loading from './components/Loading'

// Lazy load your pages for code splitting
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const SeoService = lazy(() => import('./pages/services/SeoService'))
const LocalSeoService = lazy(() => import('./pages/services/LocalSeoService'))
const LinkBuilding = lazy(() => import('./pages/services/LinkBuilding'))
const PpcGoogleAds = lazy(() => import('./pages/services/PpcGoogleAds'))
const SocialMediaMarketing = lazy(() => import('./pages/services/SocialMediaMarketing'))
const WebDesignDevelopment = lazy(() => import('./pages/services/WebDesignDevelopment'))
const AppDevelopment = lazy(() => import('./pages/services/AppDevelopment'))
const VideoMarketing = lazy(() => import('./pages/services/VideoMarketing'))
const ContentMarketing = lazy(() => import('./pages/services/ContentMarketing'))
const Faqs = lazy(() => import('./pages/Faqs'))
const ContactUs = lazy(() => import('./pages/ContactUs'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/services/seo-service" element={<SeoService />} />
        <Route path="/services/local-seo-service" element={<LocalSeoService />} />
        <Route path="/services/link-building" element={<LinkBuilding />} />
        <Route path="/services/ppc-google-ads" element={<PpcGoogleAds />} />
        <Route path="/services/social-media-marketing" element={<SocialMediaMarketing />} />
        <Route path="/services/web-design-development" element={<WebDesignDevelopment />} />
        <Route path="/services/app-development" element={<AppDevelopment />} />
        <Route path="/services/video-marketing" element={<VideoMarketing />} />
        <Route path="/services/content-marketing" element={<ContentMarketing />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

export default App