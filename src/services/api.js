const API_BASE = import.meta.env.VITE_API_URL || ''
function headers() {
  const token = localStorage.getItem('lgp.token')
  const h = { 'Content-Type': 'application/json' }
  if (token) h['Authorization'] = `Bearer ${token}`
  return h
}
async function handleResponse(res) {
  const ct = res.headers.get('content-type') || ''
  const isJson = ct.includes('application/json')
  const data = isJson ? await res.json().catch(() => ({})) : await res.text()
  if (!res.ok) {
    const msg = (isJson ? (data.message || data.error) : String(data)).slice(0, 400)
    throw new Error(msg || `HTTP ${res.status}`)
  }
  return data
}
export async function get(path, params) {
  const url = new URL(`${API_BASE}${path}`)
  if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  const res = await fetch(url, { headers: headers() })
  if (res.status === 401) { localStorage.removeItem('lgp.token'); location.assign('/auth/sign-in'); return }
  return handleResponse(res)
}
export async function post(path, body) {
  const res = await fetch(`${API_BASE}${path}`, { method: 'POST', headers: headers(), body: JSON.stringify(body || {}) })
  if (res.status === 401) { localStorage.removeItem('lgp.token'); location.assign('/auth/sign-in'); return }
  return handleResponse(res)
}
