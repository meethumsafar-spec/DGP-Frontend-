import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LogoLoading from './components/Loading' // DGP logo reveal  -> HOME only
import PageLoader from './components/PageLoader' // light dynamic loader -> every other page
import ServiceLayout from './pages/services/ServiceLayout'
import BackToTop from './components/BackToTop'
import FloatingContactButtons from './hooks/useFloatingContactButtons.jsx'
import siteDate from './data/site.js';
import useScrollToTop from './hooks/useScrollToTop.js'
import PageSEO from './components/PageSEO.jsx'
// Lazy load your pages for code splitting
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const SeoService = lazy(() => import('./pages/services/SeoService'))
const LocalSeoService = lazy(() => import('./pages/services/LocalSeoService'))
const LinkBuilding = lazy(() => import('./pages/services/LinkBuilding'))
const PpcGoogleAds = lazy(() => import('./pages/services/PpcGoogleAds'))
const GeoAeoServicePage = lazy(() => import('./pages/services/GeoAeoServicePage'))
const SocialMediaMarketing = lazy(() => import('./pages/services/SocialMediaMarketing'))
const WebDesignDevelopment = lazy(() => import('./pages/services/WebDesignDevelopment'))
const AppDevelopment = lazy(() => import('./pages/services/AppDevelopment'))
const VideoMarketing = lazy(() => import('./pages/services/VideoMarketing'))
const ContentMarketing = lazy(() => import('./pages/services/ContentMarketing'))
const Faqs = lazy(() => import('./pages/Faqs'))
const ContactUs = lazy(() => import('./pages/ContactUs'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Pricing = lazy(() => import("./pages/Pricing.jsx"))

/*
  Rendered next to <Home /> inside its own <Suspense>.
  React only mounts it once the lazy Home chunk has finished loading,
  so it is an exact "Home is ready" signal for the logo loader.
*/
function Ready({ onReady }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}

/* ------------------------------------------------------------------ */
/*  Home route: shows the DGP logo loader EVERY time Home loads        */
/*  (page refresh, direct visit, or clicking back to Home).            */
/*                                                                      */
/*  Want it on refresh / first visit only, NOT when navigating back     */
/*  to Home inside the site?  Set PLAY_ON_EVERY_HOME_VISIT = false.     */
/* ------------------------------------------------------------------ */
const PLAY_ON_EVERY_HOME_VISIT = true
let splashPlayedOnce = false

function HomeRoute({ onAnimationComplete }) {
  const [showSplash, setShowSplash] = useState(
    () => PLAY_ON_EVERY_HOME_VISIT || !splashPlayedOnce
  )
  const [homeReady, setHomeReady] = useState(false)

  const handleReady = useCallback(() => setHomeReady(true), [])

  // ON LOADING COMPLETE -> remove the loader and show the Home screen
  const handleComplete = useCallback(() => {
    splashPlayedOnce = true
    setShowSplash(false)
    onAnimationComplete()
    // 👉 anything you want to run when the loader finishes goes here
  }, [onAnimationComplete])

  // stop the page behind the loader from scrolling
  useEffect(() => {
    if (!showSplash) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [showSplash])

  return (
    <>
      <AnimatePresence>
        {showSplash && <LogoLoading ready={homeReady} onComplete={handleComplete} />}
      </AnimatePresence>

      {/* Home loads underneath while the logo loader plays.
          Its own Suspense keeps the other-pages loader from showing here. */}
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <Home />
        <Ready onReady={handleReady} />
      </Suspense>
    </>
  )
}

function App() {
  useScrollToTop() // Custom hook to scroll to top on route change
  const isHome = window.location.pathname === "/";
  const [homeAnimationComplete, setHomeAnimationComplete] = useState(!isHome);
  return (
    <>
      <PageSEO />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomeRoute onAnimationComplete={() => setHomeAnimationComplete(true)} />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/services" element={<ServiceLayout />}>
            <Route index element={<Navigate to="/services/seo-service" replace />} />
            <Route path="seo-service" element={<SeoService />} />
            <Route path="local-seo-service" element={<LocalSeoService />} />
            <Route path="link-building" element={<LinkBuilding />} />
            <Route path="ppc-google-ads" element={<PpcGoogleAds />} />
            <Route path="social-media-marketing" element={<SocialMediaMarketing />} />
            <Route path="web-design-development" element={<WebDesignDevelopment />} />
            <Route path="app-development" element={<AppDevelopment />} />
            <Route path="video-marketing" element={<VideoMarketing />} />
            <Route path="content-marketing" element={<ContentMarketing />} />
          </Route>
          <Route path="/services/geo-aeo-services" element={<GeoAeoServicePage />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/service" element={<Navigate to="/pricing" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <BackToTop />
      <FloatingContactButtons
        phoneNumber={siteDate?.phone}
        whatsappMessage="Hello, I would like to know more about your services."
        show={homeAnimationComplete}
      />
    </>
  )
}

export default App
