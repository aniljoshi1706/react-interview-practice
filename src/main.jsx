import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { ToastProvider } from './Toast-message/ToastContext.jsx'
// import ToastContainer from './Toast-message/ToastContainer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <App />
  
  </StrictMode>,
)
