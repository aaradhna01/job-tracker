export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch((import.meta.env.VITE_API_URL || '') + '/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) { localStorage.clear(); location.reload(); }
    throw new Error(data.message || 'Could not reach the server');
  }
  return data;
}