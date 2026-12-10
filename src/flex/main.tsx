import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import FlexPage from './FlexPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FlexPage />
  </StrictMode>,
)
