const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...init.headers,
    },
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message ?? `Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function initCsrfCookie(): Promise<void> {
  await fetch(`${API_BASE_URL}/sanctum/csrf-cookie`, {
    credentials: 'include',
  });
}

export async function login(email: string, password: string) {
  await initCsrfCookie();

  return apiFetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function refreshSession() {
  return apiFetch('/api/auth/refresh', { method: 'POST' });
}

export async function getSession() {
  return apiFetch('/api/auth/session');
}

export async function logout() {
  return apiFetch('/api/auth/logout', { method: 'POST' });
}
