import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Шрифты локально (152-ФЗ: без Google Fonts)
import '@fontsource/golos-text/cyrillic-400.css'
import '@fontsource/golos-text/latin-400.css'
import '@fontsource/golos-text/cyrillic-500.css'
import '@fontsource/golos-text/cyrillic-600.css'
import '@fontsource/golos-text/latin-600.css'
import '@fontsource/golos-text/cyrillic-700.css'
import '@fontsource/cormorant-garamond/cyrillic-400-italic.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
