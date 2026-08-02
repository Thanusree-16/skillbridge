const BASE_URL = 'http://localhost:8080'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  const text = await res.text()
  const data = text ? JSON.parse(text) : null

  if (!res.ok) {
    const message = (data && (data.message || data.error)) || `Request failed (${res.status})`
    throw new Error(message)
  }

  return data
}

export const api = {
  register: (payload) =>
    request('/api/users/register', { method: 'POST', body: JSON.stringify(payload) }),

  login: (payload) =>
    request('/api/users/login', { method: 'POST', body: JSON.stringify(payload) }),

  getJobs: () => request('/api/jobs'),

  getClientJobs: (email) =>
    request(`/api/jobs/client?email=${encodeURIComponent(email)}`),

  createJob: (payload, email) =>
    request(`/api/jobs?email=${encodeURIComponent(email)}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getProfile: (userId) => request(`/profiles/${userId}`),

  saveProfile: (payload) =>
    request('/profiles', { method: 'POST', body: JSON.stringify(payload) }),

  applyToJob: (payload) =>
    request('/applications', { method: 'POST', body: JSON.stringify(payload) }),

  getApplicationsForJob: (jobId) => request(`/applications/job/${jobId}`),

  getApplicationsForStudent: (freelancerId) =>
    request(`/applications/student/${encodeURIComponent(freelancerId)}`),
}
