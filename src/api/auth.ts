import { apiRequest, setToken } from "@/api/client";

export type LoginUser = {
    id: string;
    email: string;
    role: string | null;
};

type ApiLoginResponse = {
    success: boolean;
    message: string;
    token: string;
    access_token: string;
    refresh_token?: string;
    user: LoginUser;
}

export async function login(email: string, password: string) {
    const response = await apiRequest<ApiLoginResponse>("/auth/login", {
        method: "POST",
        body: { email, password }
    });
    setToken(response.access_token);
    return { token: response.access_token, user: response.user };
}

export async function logout() {
    setToken(null)
}