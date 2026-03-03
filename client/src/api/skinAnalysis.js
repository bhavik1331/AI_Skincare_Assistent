const API_BASE = '/api'

function jsonHeaders(authHeaders = {}) {
  return { 'Content-Type': 'application/json', ...authHeaders }
}

export async function analyzeSkin(imageBase64, questionnaireAnswers, authHeaders = {}) {
  const res = await fetch(`${API_BASE}/analyze-skin`, {
    method: 'POST',
    headers: jsonHeaders(authHeaders),
    body: JSON.stringify({
      image: imageBase64,
      questionnaire: questionnaireAnswers,
    }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Analysis failed')
  }
  return res.json()
}

export async function getReports(authHeaders) {
  const res = await fetch(`${API_BASE}/reports`, {
    headers: authHeaders,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to fetch reports')
  }
  return res.json()
}

export async function getReport(id, authHeaders) {
  const res = await fetch(`${API_BASE}/reports/${id}`, {
    headers: authHeaders,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Report not found')
  }
  return res.json()
}

export async function updateReportRating(id, rating, authHeaders) {
  const res = await fetch(`${API_BASE}/reports/${id}/rating`, {
    method: 'PATCH',
    headers: jsonHeaders(authHeaders),
    body: JSON.stringify({ rating }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to update')
  }
  return res.json()
}
