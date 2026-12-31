import { useEffect, useState } from 'react'
import StaticPage from './StaticPage.jsx'
import TenantList from './TenantList.jsx'
import './App.css'

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const showTenants = hash === '#/tenants'

  return (
    <>
      <nav className="nav">
        <a href="#/" aria-current={showTenants ? undefined : 'page'}>Home</a>
        <a href="#/tenants" aria-current={showTenants ? 'page' : undefined}>Tenants</a>
      </nav>
      {showTenants ? <TenantList /> : <StaticPage />}
    </>
  )
}

export default App
