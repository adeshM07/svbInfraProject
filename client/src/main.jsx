import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './styles/shared.css'
import { BrowserRouter } from "react-router-dom";

// Pages set their own title and description; remove the static fallbacks so they are not doubled.
document.head.querySelectorAll('[data-fallback]').forEach((tag) => tag.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

