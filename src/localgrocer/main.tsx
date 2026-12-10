import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import LocalGrocerPage from './LocalGrocerPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocalGrocerPage />
  </StrictMode>,
)
