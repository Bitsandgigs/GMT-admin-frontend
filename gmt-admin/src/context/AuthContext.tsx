import { createContext, useState, useEffect, type ReactNode } from "react";

interface User {
  username: string;
  token: string;
  role?: string;
}

// interface AuthContextType {
//   user: User | null;
//   loading: boolean;
//   login: (username: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   getAuthHeaders: () => HeadersInit;
// }
export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  register: (username: string, password: string, role: string) => boolean;
   getAuthHeaders: () => HeadersInit;
  // other properties...
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => false,
  logout: () => {},
  getAuthHeaders: () => ({}),
});



export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Load user from localStorage before rendering anything
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
      } catch {
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  // ✅ Login via API
  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("https://api.gmtherapeutics.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ username, password }),
      });

      if (!response.ok) return false;

      const data = await response.json();
      if (data.access_token) {
        const loggedUser = { username, token: data.access_token };
        localStorage.setItem("user", JSON.stringify(loggedUser));
        setUser(loggedUser);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const getAuthHeaders = (): HeadersInit =>
    user?.token
      ? { Authorization: `Bearer ${user.token}`, "Content-Type": "application/json" }
      : { "Content-Type": "application/json" };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, getAuthHeaders }}>
      {children}
    </AuthContext.Provider>
  );
};
