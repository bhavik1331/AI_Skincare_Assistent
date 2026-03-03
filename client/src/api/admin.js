const API_BASE = '/api'

function headers(authHeaders) {
  return { 'Content-Type': 'application/json', ...authHeaders }
}

export async function getRules(authHeaders) {
  const res = await fetch(`${API_BASE}/admin/rules`, { headers: authHeaders })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Failed to fetch rules')
  return data
}

export async function saveRule(key, type, value, label, authHeaders) {
  const res = await fetch(`${API_BASE}/admin/rules/${encodeURIComponent(key)}`, {
    method: 'PUT',
    headers: headers(authHeaders),
    body: JSON.stringify({ type, value, label }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Failed to save rule')
  return data
}

export async function deleteRule(key, authHeaders) {
  const res = await fetch(`${API_BASE}/admin/rules/${encodeURIComponent(key)}`, {
    method: 'DELETE',
    headers: authHeaders,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Failed to delete rule')
  return data
}
