export type ApiStudent = {
    id: number;
    nisn: string;
    fullName: string;
    classId?: number;
    className: string;
    classCode?: string;
    homeroomTeacher?: string;
    academicYear?: string;
    email?: string;
    gender: "L" | "P";
    status: string;
    createdAt?: string;
    updatedAt?: string;
};

export type ApiListResponse<T> = {
    data: T[];
    success: boolean;
    count: number;
};

export type ApiSingleResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export type ApiSettings = {
  id: number;
  adminName: string;
  adminEmail: string;
  jabatan: string;
  nip: string;
  telepon: string;
  schoolName: string;
  npsn: string;
  emailSekolah: string;
  teleponSekolah: string;
  academicYear: string;
  semester: string;
  updatedAt?: string;
};