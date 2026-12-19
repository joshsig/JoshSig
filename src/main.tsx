import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
// Self-hosted, Latin only: display, subheading and body faces
import '@fontsource/merriweather-sans/latin-700.css'
import '@fontsource/merriweather-sans/latin-800.css'
import '@fontsource/pt-serif/latin-400.css'
import '@fontsource/pt-serif/latin-700.css'
import '@fontsource/duru-sans/latin-400.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
