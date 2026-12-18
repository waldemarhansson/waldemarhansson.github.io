import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import EntryPoint from './components/EntryPoint'


// Preserve links shared before the switch from hash routing.
function migrateHash() {
  const oldRoute = location.hash.match(/^#\/(film|stills)?\/?(#[\w-]+)?$/)
  if (oldRoute) {
    const path = oldRoute[1] ? '/' + oldRoute[1] + '/' : '/'
    if (path === location.pathname) history.replaceState(null, '', path + location.search + (oldRoute[2] || ''))
    else location.replace(path + location.search + (oldRoute[2] || ''))
  }
}
migrateHash()
window.addEventListener("hashchange", migrateHash)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <EntryPoint />
    </BrowserRouter>
  </React.StrictMode>,
)
