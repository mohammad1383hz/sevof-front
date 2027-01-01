import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { LANGUAGES } from './src/i18n/config'

/** robots.txt, sitemap.xml and absolute addresses in index.html, all from one setting. Keep the default equal to src/config/site.ts. */
const seoFiles = (site: string): Plugin => ({
  name: 'sevof-seo-files',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site),
  generateBundle() {
    const address = (path: string, lang: string) => `${site}${path}${lang === 'en' ? '' : `?lang=${lang}`}`
    const urls = ['/', '/privacy'].flatMap((path) => {
      const versions = LANGUAGES.map(({ code }) => `<xhtml:link rel="alternate" hreflang="${code}" href="${address(path, code)}"/>`).join('')
      return LANGUAGES.map(({ code }) => `  <url><loc>${address(path, code)}</loc>${versions}<xhtml:link rel="alternate" hreflang="x-default" href="${address(path, 'en')}"/></url>`)
    })
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    })
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nDisallow: /dashboard\nDisallow: /sites/\nDisallow: /developer/\nDisallow: /support\nDisallow: /subscription\n\nSitemap: ${site}/sitemap.xml\n`,
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), seoFiles((loadEnv(mode, '.').VITE_SITE_URL || 'https://app.sevof.com').replace(/\/$/, ''))],
  build: {
    outDir: 'build'
  }
}))
