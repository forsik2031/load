import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Sec from './sec1.jsx'
import App from './App.jsx'
import Secc from './sec2.jsx'
import Fram from './sec3.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Sec />
    <Secc />
    <Fram/>
  </StrictMode>,
)
