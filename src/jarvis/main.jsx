import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import './jarvis.css'
import Jarvis from './Jarvis.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Jarvis />
  </StrictMode>,
)
