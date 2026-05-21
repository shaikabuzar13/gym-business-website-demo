import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { CursorProvider } from './context/CursorContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CursorProvider>
      <App />
    </CursorProvider>
  </React.StrictMode>
)
