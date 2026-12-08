import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { students as initialStudents } from "@/data/student";
import type { Student } from "@/data/student";
import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudentApi,
  deleteStudentApi,
} from "@/api/students";

export type StudentInput = Omit<Student, "id">;

type StudentsContextValue = {
  students: Student[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  addStudent: (data: StudentInput) => Promise<void>;
  updateStudent: (id: number, data: StudentInput) => Promise<void>;
  deleteStudent: (id: number) => Promise<void>;
};

const StudentsContext = createContext<StudentsContextValue | null>(null);

export function StudentsProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengambil data siswa",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reload();
  }, []);

  async function addStudent(data: StudentInput) {
  const created = await createStudent(data);
  setStudents((prev) => [...prev, created]);
}

async function updateStudent(id: number, data: StudentInput) {
  const updated = await updateStudentApi(id, data);
  setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)));
}

async function deleteStudent(id: number) {
  await deleteStudentApi(id);
  setStudents((prev) => prev.filter((s) => s.id !== id));
}

  return (
    <StudentsContext.Provider
      value={{
        students,
        loading,
        error,
        reload,
        addStudent,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </StudentsContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentsContext);

  if (!context) {
    throw new Error("useStudents harus dipakai di dalam StudentsProvider");
  }

  return context;
}
