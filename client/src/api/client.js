const BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.error || 'エラーが発生しました');
  }
  return json;
}

export async function register(username, password) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function login(username, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function getItems(type, sort, order) {
  const params = new URLSearchParams();
  if (sort) params.set('sort', sort);
  if (order) params.set('order', order);
  const qs = params.toString();
  return request(`/${type}${qs ? '?' + qs : ''}`);
}

export async function createItem(type, data) {
  return request(`/${type}`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateItem(type, id, data) {
  return request(`/${type}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteItem(type, id) {
  return request(`/${type}/${id}`, {
    method: 'DELETE',
  });
}
