const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api/v1';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
    public readonly traceId?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Replace this seam with an OIDC SDK/session integration.
// Do not store production credentials in source code or frontend environment files.
export interface TokenProvider {
  getAccessToken(): Promise<string | null>;
}

const tokenProvider: TokenProvider = {
  async getAccessToken() {
    return null;
  },
};

export async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const token = await tokenProvider.getAccessToken();
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });

  if (!response.ok) {
    const problem = await response.json().catch(() => null) as
      | { detail?: string; title?: string; code?: string; traceId?: string }
      | null;
    throw new ApiError(
      problem?.detail ?? problem?.title ?? `Request failed (${response.status})`,
      response.status,
      problem?.code,
      problem?.traceId,
    );
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
