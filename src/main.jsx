import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SuppliersPage from "./modules/procurement/pages/SuppliersPage.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SuppliersPage />
  </StrictMode>,
)
