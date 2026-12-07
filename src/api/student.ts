import { apiRequest, getToken } from "@/api/client";
import type { ApiListResponse, ApiSingleResponse, ApiStudent } from "@/api/types";
import type { Student } from "@/data/student";
import type { StudentInput } from "@/context/StudentsProvider";

function mapStatus(status: string): Student["status"] {
  const s = status.toLowerCase();
  return s === "active" || s === "aktif" ? "Aktif" : "Tidak Aktif";
}

function mapStudent(item: ApiStudent): Student {
    return {
        id: item.id,
        name: item.fullName,
        nis: item.nis,
        kelas: item.className,
        gender: item.gender,
        status: mapStatus(item.status),
    };
}

export async function getStudents(): Promise<Student[]> {
    const response = await apiRequest<ApiListResponse<ApiStudent>>("/students");
    return response.data.map(mapStudent);
  }
  
  function toApiBody(data: StudentInput) {
    return {
      nis: data.nis,
      fullName: data.name,
      className: data.kelas,
      gender: data.gender,
      status: data.status === "Aktif" ? "active" : "inactive",
  };
}

export async function createStudent(data: StudentInput): Promise<Student> {
  const response = await apiRequest<ApiSingleResponse<ApiStudent>>("/students", {
    method: "POST",
    body: toApiBody(data),
    token: getToken(),
  });
  return mapStudent(response.data);
}

export async function updateStudentApi(id: number, data: StudentInput): Promise<Student> {
  const response = await apiRequest<ApiSingleResponse<ApiStudent>>(`/students/${id}`, {
    method: "PUT",
    body: toApiBody(data),
    token: getToken(),
  });
  return mapStudent(response.data);
}

export async function deleteStudentApi(id: number): Promise<void> {
  await apiRequest(`/students/${id}`, {
    method: "DELETE",
    token: getToken(),
  });
}