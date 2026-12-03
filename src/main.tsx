import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'
import './knowledge-hub-theme.css'
import 'katex/dist/katex.min.css'
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(registration => {
      // Check for a newer worker on each visit and when the device reconnects.
      void registration.update().catch(() => undefined)
      window.addEventListener('online', () => {
        void registration.update().catch(() => undefined)
      })
    }).catch(error => {
      console.warn('StudySphere offline support could not be registered:', error)
    })
  })
}
