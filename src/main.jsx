import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import SmoothScroll from './components/SmoothScroll.jsx'
import { HelmetProvider } from 'react-helmet-async'

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {
      // The site remains usable when service workers are unavailable.
    })
  }, { once: true })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
        <SmoothScroll />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
