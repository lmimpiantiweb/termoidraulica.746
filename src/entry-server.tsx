// Usato solo in fase di build (scripts/prerender.js) per generare l'HTML statico di ogni pagina.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async'
import { AppContent } from './App'

export const routes = ['/', '/servizi', '/preventivo', '/contatti', '/privacy', '/pronto-intervento-idraulico-torino', '/zone-servite']

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {}
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppContent />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
  const h = helmetContext.helmet!
  const head = [h.title, h.meta, h.link, h.script].map((x) => x.toString()).join('\n    ')
  return { html, head }
}
