import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Order matters: later files override earlier ones.
import "./styles/index.css";
import "./components/ui/Marquee.css";
import "./styles/CustomShape.css";
import "./styles/Landing.css";
import "./styles/Footer.css";
import "./styles/About.css";
import "./styles/Service.css";
import "./styles/app.css";
import "./styles/ContactUS.css";
import "./styles/HSE.css";
import "./styles/shared.css";
import App from './app/App'
import { BrowserRouter } from "react-router-dom";

// Pages set their own title and description; remove the static fallbacks so they are not doubled.
document.head.querySelectorAll('[data-fallback]').forEach((tag) => tag.remove())

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages already contain their HTML; the dev server starts empty.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)

