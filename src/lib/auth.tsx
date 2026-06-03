import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api";

type User = {
  id: number;
  username: string;
  email: string;
  phone: string;
  role: string;
  boutique_id: number | null;
  boutique_name: string | null;
};

type AuthContext = {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<User>;
  register: (username: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => void;
};

const Ctx = createContext<AuthContext>(null!);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (api.isAuthenticated()) {
      api.me().then(setUser).catch(() => api.clearTokens()).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (username: string, password: string) => {
    const u = await api.login(username, password);
    setUser(u);
    return u;
  };

  const register = async (username: string, email: string, password: string, phone = "") => {
    const u = await api.register(username, email, password, phone);
    setUser(u);
  };

  const logout = () => {
    api.logout();
    setUser(null);
  };

  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  return useContext(Ctx);
}
