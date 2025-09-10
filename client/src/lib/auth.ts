import { apiRequest } from "./queryClient";

export interface User {
  id: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";

export const auth = {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  },

  getUser(): User | null {
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  setUser(user: User): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },

  isAdmin(): boolean {
    const user = this.getUser();
    return user?.role === "admin";
  },

  isStudent(): boolean {
    const user = this.getUser();
    return user?.role === "student";
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await apiRequest("POST", "/api/auth/login", {
      email,
      password,
    });
    const data = await response.json();
    this.setToken(data.token);
    this.setUser(data.user);
    return data;
  },

  async signup(email: string, password: string, confirmPassword: string, name: string, role: string): Promise<AuthResponse> {
    const response = await apiRequest("POST", "/api/auth/signup", {
      email,
      password,
      confirmPassword,
      name,
      role,
    });
    const data = await response.json();
    this.setToken(data.token);
    this.setUser(data.user);
    return data;
  },

  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },
};
