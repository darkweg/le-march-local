const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

class ApiClient {
  private getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("access_token");
  }

  private getRefreshToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("refresh_token");
  }

  private setTokens(access: string, refresh: string) {
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
  }

  clearTokens() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    auth = false
  ): Promise<T> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (auth) {
      const token = this.getToken();
      if (token) headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 401 && auth) {
      const refreshed = await this.tryRefresh();
      if (refreshed) return this.request(method, path, body, auth);
    }

    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || JSON.stringify(err));
    }

    return res.json();
  }

  private async tryRefresh(): Promise<boolean> {
    const refresh = this.getRefreshToken();
    if (!refresh) return false;
    try {
      const res = await fetch(`${API_BASE}/auth/login/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
      });
      if (!res.ok) return false;
      const data = await res.json();
      this.setTokens(data.access, refresh);
      return true;
    } catch {
      return false;
    }
  }

  get<T>(path: string, auth = false) {
    return this.request<T>("GET", path, undefined, auth);
  }

  post<T>(path: string, body?: unknown, auth = false) {
    return this.request<T>("POST", path, body, auth);
  }

  patch<T>(path: string, body?: unknown, auth = false) {
    return this.request<T>("PATCH", path, body, auth);
  }

  delete<T>(path: string, auth = false) {
    return this.request<T>("DELETE", path, undefined, auth);
  }

  // ── Auth helpers ────────────────────────────────────

  async login(username: string, password: string) {
    const data = await this.post<{ access: string; refresh: string }>(
      "/auth/login/",
      { username, password }
    );
    this.setTokens(data.access, data.refresh);
    return this.me();
  }

  async register(username: string, email: string, password: string, phone = "") {
    const data = await this.post<{ id: number; username: string; email: string }>(
      "/auth/register/",
      { username, email, password, phone }
    );
    return this.login(username, password);
  }

  async me() {
    return this.get<{
      id: number;
      username: string;
      email: string;
      phone: string;
      role: string;
      boutique_id: number | null;
      boutique_name: string | null;
    }>("/auth/me/", true);
  }

  logout() {
    this.clearTokens();
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export const api = new ApiClient();
