import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { getSettings, updateSettings } from "@/api/settings";
import { initialSchool, initialUser } from "@/data/settings";
import type { SchoolInfo, UserProfile } from "@/data/settings";

type SettingsContextValue = {
  user: UserProfile;
  school: SchoolInfo;
  loading: boolean;
  error: string | null;
  saveAll: (newUser: UserProfile, newSchool: SchoolInfo) => Promise<void>;
  reload: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [school, setSchool] = useState<SchoolInfo>(initialSchool);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    setLoading(true);
    try {
      const data = await getSettings();
      setUser(data.user);
      setSchool(data.school);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengambil pengaturan");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reload();
  }, []);

  async function saveAll(newUser: UserProfile, newSchool: SchoolInfo) {
    await updateSettings(newUser, newSchool);
    setUser(newUser);
    setSchool(newSchool);
  }

  return (
    <SettingsContext.Provider
      value={{ user, school, loading, error, saveAll, reload }}
    >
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