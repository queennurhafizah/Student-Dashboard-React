import { createContext, useContext, useState, type ReactNode } from "react";
import { useSettings } from "./SettingsProvider";

const SESSION_KEY = "student-dashboard-session";

type AuthContextValue = {
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user } = useSettings();

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem(SESSION_KEY) === "1",
  );

  function login(email: string, password: string): boolean {
    const ok = email.trim() === user.email && password === user.password;
    if (!ok) return false;
    localStorage.setItem(SESSION_KEY, "1");
    setIsLoggedIn(true);
    return true;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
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
