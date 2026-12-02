export type ApiStudent = {
    id: number;
    nisn: string;
    fullName: string;
    classId?: string;
    className: string;
    classCode?: string;
    homeroomTeacher?: string;
    academicYear?: string;
    email?: string;
    status: string;
    createdAt?: string;
    updatedAt?: string;
};

export type ApiListResponse<T> = {
    data: T[];
    success: boolean;
    count: number;
};