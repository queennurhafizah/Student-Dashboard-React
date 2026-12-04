import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { login as apiLogin, logout as apiLogout } from "@/api/auth";
import { getToken } from "@/api/client";

const SESSION_KEY = "student-dashboard-session";

type AuthContextValue = {
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ isLoggedIn, setIsLoggedIn ] = useState(() => getToken() !== null);
  
  async function login(email: string, password: string) {
    await apiLogin(email.trim(), password);
    setIsLoggedIn(true);
  }

  function logout() {
    apiLogout();
    setIsLoggedIn(false);
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth harus dipakai di dalam AuthProvider");
  }

  return context;
}
