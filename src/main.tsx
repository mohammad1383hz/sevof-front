import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './theme/theme.ts'
import App from './App.tsx'
import I18nRoot from './i18n/I18nRoot.tsx'
import { getLang, initI18n } from './i18n'

// A tab left open across a release asks for page files that no longer exist: reload once to get the new ones.
window.addEventListener('vite:preloadError', () => {
  const last = Number(sessionStorage.getItem('sevofReloadedAt') ?? 0)
  if (Date.now() - last < 30_000) return
  sessionStorage.setItem('sevofReloadedAt', String(Date.now()))
  window.location.reload()
})

// Pick the interface language (saved choice → visitor country by IP → English) before the first render.
initI18n().finally(() => {
  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <I18nRoot>
        <App />
      </I18nRoot>
    </StrictMode>
  )
  // The public pages arrive already drawn in English (scripts/prerender.mjs); index.html empties them when they don't apply.
  if (document.documentElement.dataset.page && getLang() === 'en') hydrateRoot(root, app)
  else createRoot(root).render(app)
})
