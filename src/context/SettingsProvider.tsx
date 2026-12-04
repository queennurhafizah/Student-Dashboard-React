import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { initialUser, initialSchool } from "@/data/settings";
import type { SchoolInfo, UserProfile } from "@/data/settings";
import { getSettings } from "@/api/settings";
import { data } from "react-router-dom";

type SettingsContextValue = {
  user: UserProfile;
  school: SchoolInfo;
  loading: boolean;
  error: string | null;
  saveUser: (data: UserProfile) => void;
  saveSchool: (data: SchoolInfo) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [school, setSchool] = useState<SchoolInfo>(initialSchool);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null> (null);

  useEffect(() => {
    let cancelled = false;

    getSettings()
      .then((data) => {
        if(cancelled) return;
        setUser(data.user);
        setSchool(data.school);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setError(error instanceof Error ? error.message : "Gagal mengambil pengaturan")
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function saveUser(data: UserProfile) {
    setUser(data);
  }

  function saveSchool(data: SchoolInfo) {
    setSchool(data);
  }

  return (
    <SettingsContext.Provider value={{ user, school, loading, error, saveUser, saveSchool }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error("useSettings harus dipakai di dalam SettingsProvider");
  }

  return context;
}