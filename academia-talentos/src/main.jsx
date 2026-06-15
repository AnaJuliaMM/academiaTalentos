import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Provedor do contexto para a aplicação
import { SportProvider } from './context/SportContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SportProvider>
      <App />
    </SportProvider>
  </StrictMode>,
)
