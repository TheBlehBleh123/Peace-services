// Build-time only: renders one route to HTML for scripts/prerender.mjs.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import Root from './Root.jsx'
import { SeoContext } from './lib/seoContext.js'

export function render(url) {
  let seo = null // filled by SEOHead while rendering (effects don't run on the server)
  const html = renderToString(
    <StrictMode>
      <SeoContext.Provider value={tags => { seo = tags }}>
        <StaticRouter location={url}><Root /></StaticRouter>
      </SeoContext.Provider>
    </StrictMode>,
  )
  return { html, seo }
}
