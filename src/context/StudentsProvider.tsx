import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { students as initialStudents } from "@/data/student";
import type { Student } from "@/data/student";
import { useEffect, useState } from "react";
import { getStudents } from "@/api/student";

export type StudentInput = Omit<Student, "id">;

type StudentsContextValue = {
  students: Student[];
  loading: boolean;
  error: string | null;
  addStudent: (data: StudentInput) => void;
  updateStudent: (id: number, data: StudentInput) => void;
  deleteStudent: (id: number) => void;
};

const StudentsContext = createContext<StudentsContextValue | null>(null);

export function StudentsProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getStudents()
      .then((data) => {
        if (!cancelled) setStudents(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Gagal mengambil data siswa",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function addStudent(data: StudentInput) {
    setStudents((prev) => {
      const nextId =
        prev.length === 0 ? 1 : Math.max(...prev.map((s) => s.id)) + 1;
      return [...prev, { id: nextId, ...data }];
    });
  }

  function updateStudent(id: number, data: StudentInput) {
    setStudents((prev) =>
      prev.map((student) => (student.id === id ? { id, ...data } : student)),
    );
  }

  function deleteStudent(id: number) {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  }

  return (
    <StudentsContext.Provider
      value={{
        students,
        loading,
        error,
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
