import { apiRequest } from "@/api/client";
import type { ApiListResponse, ApiStudent } from "@/api/types";
import type { Student } from "@/data/student";

function mapStatus(status: string): Student["status"] {
    return status.toLowerCase() === "active" ? "Aktif" : "Tidak Aktif";
}

function mapStudent(item: ApiStudent): Student {
    return {
        id: item.id,
        name: item.fullName,
        nis: item.nisn,
        kelas: item.className,
        gender: item.gender,
        status: mapStatus(item.status),
    };
}

export async function getStudents(): Promise<Student[]> {
    const response = await apiRequest<ApiListResponse<ApiStudent>>("/students");
    return response.data.map(mapStudent);
}