import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import ServicePage from './ServicePage.jsx'
import { PrivacyPolicy, NotFound } from './Pages.jsx'
import { SERVICE_PAGES } from './services.js'
import './styles.css'

// Google Analytics 4. The ID is public (it ends up in the page anyway); VITE_GA_ID overrides it.
// Only built sites report, so local development does not count as visits.
const gaId = import.meta.env.VITE_GA_ID || (import.meta.env.PROD ? 'G-JBZ8LJ68ST' : '')
if (gaId) {
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', gaId)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
  document.head.appendChild(s)
}

// Each service page lives at /<slug>; /privacy-policy is the policy; the build marks its 404 page
// with data-page="404" (Vercel serves it at any unknown URL); everything else is the home page.
const rootEl = document.getElementById('root')
const slug = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '')
const page = SERVICE_PAGES.find((s) => s.slug === slug)
const ui = rootEl.dataset.page === '404' ? <NotFound />
  : slug === 'privacy-policy' ? <PrivacyPolicy />
  : page ? <ServicePage page={page} /> : <App />

// The build pre-renders each page into #root; hydrate it. Fall back to a fresh render in dev.
if (rootEl.hasChildNodes()) hydrateRoot(rootEl, ui)
else createRoot(rootEl).render(ui)

// Parallax (after Studio DADO): each photo drifts slowly inside its frame as it crosses the screen.
// --py runs from -1 (frame entering at the bottom) to 1 (leaving at the top); styles.css turns it into movement.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let queued = false
  const update = () => {
    queued = false
    const h = innerHeight
    for (const el of document.querySelectorAll('.photo')) {
      const r = el.getBoundingClientRect()
      if (r.bottom < 0 || r.top > h) continue
      el.style.setProperty('--py', Math.min(1, Math.max(-1, ((h - r.top) / (h + r.height)) * 2 - 1)).toFixed(3))
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
  queue()
}
