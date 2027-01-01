import { useEffect, useState } from 'react'
import './TenantList.css'

function TenantList() {
  const [tenants, setTenants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadTenants() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tenants`, { signal: controller.signal })
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        setTenants(await response.json())
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err.message)
      }
      setLoading(false)
    }

    loadTenants()
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setError('')
    setLoading(true)
    setAttempt((count) => count + 1)
  }

  return (
    <section className="tenants">
      <h1>Tenants</h1>

      {loading && <p role="status">Loading tenants…</p>}

      {!loading && error && (
        <div role="alert">
          <p>Could not load tenants: {error}</p>
          <button type="button" onClick={retry}>Retry</button>
        </div>
      )}

      {!loading && !error && tenants.length === 0 && <p>No tenants found.</p>}

      {!loading && !error && tenants.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => (
                <tr key={tenant.tenantId}>
                  <td>{tenant.name}</td>
                  <td>{tenant.status}</td>
                  <td>{new Date(tenant.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default TenantList
