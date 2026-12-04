import { apiRequest, getToken } from "@/api/client";
import type { ApiSettings, ApiSingleResponse } from "@/api/types";
import { initialUser } from "@/data/settings";
import type { SchoolInfo, UserProfile } from "@/data/settings";

export type SettingsData = {
    user: UserProfile;
    school: SchoolInfo;
};

export async function getSettings(): Promise<SettingsData> {
    const response = await apiRequest<ApiSingleResponse<ApiSettings>>("/settings");
    const s = response.data;

    return {
        user: {
            nama: s.adminName,
            email: s.adminEmail,
            nip: s.nip,
            telepon: s.telepon,
            jabatan: s.jabatan,
            password: initialUser.password,
        },
        school: {
            namaSekolah: s.schoolName,
            npsn: s.npsn,
            tahunAjaran: s.academicYear,
            semester: s.semester,
            emailSekolah: s.emailSekolah,
            teleponSekolah: s.teleponSekolah
        }
    };
}

export async function updateSettings(user: UserProfile, school: SchoolInfo) {
    const body = {
        adminName: user.nama,
        adminEmail: user.email,
        jabatan: user.jabatan,
        nip: user.nip,
        telepon: user.telepon,
        schoolName: school.namaSekolah,
        npsn: school.npsn,
        emailSekolah: school.emailSekolah,
        teleponSekolah: school.teleponSekolah,
        academicYear: school.tahunAjaran,
        semester: school.semester,
    };

    return apiRequest<ApiSingleResponse<ApiSettings>>("/settings", {
        method: "PUT",
        body,
        token: getToken(),
    });
}