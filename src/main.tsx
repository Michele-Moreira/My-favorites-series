import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import TemaProvider from './contexts/TemaProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>
    <TemaProvider>
      <App />
    </TemaProvider>
  </BrowserRouter>
</StrictMode>,
)
