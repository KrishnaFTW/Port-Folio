import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'

function applyInitialTheme() {
  const stored = localStorage.getItem('theme')
  const theme = stored === 'light' ? 'light' : 'dark'

  document.documentElement.classList.remove('dark', 'light')
  document.documentElement.classList.add(theme)
}

applyInitialTheme()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
