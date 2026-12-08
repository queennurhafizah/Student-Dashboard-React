const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
        throw new Error("VITE_API_URL belum terbaca. Pastikan file .env ada di root project dan server sudah di restart");
    }

export class ApiError extends Error {
    status: number;
    data: unknown;

    constructor(status: number, message: string, data?: unknown) {
        super(message);
        this.status = status;
        this.data = data;
        this.name = "ApiError";
    }
}

type RequestOptions = {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    token?: string | null;
};

export async function apiRequest<T>(
    path: string,
    { method = "GET", body, token }: RequestOptions = {},
): Promise<T> {
    const headers: Record<string, string> = {
        Accept: "application/json"
    };
    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    const authToken = token !== undefined ? token : getToken();
    if (authToken) {
        headers["Authorization"] = `Bearer ${authToken}`;
    }

    const response = await fetch(`${BASE_URL}${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const text = await response.text();
    let data: any = undefined;
    try {
        data = text ? JSON.parse(text) : undefined;
    } catch {
        data = undefined;
    }

    if (response.status === 401 && getToken()) {
        handleUnauthorized();
    }

    if (!response.ok) {
        const message =
            (data && typeof data.message === "string" && data.message) || `Request gagal dengan status ${response.status}`;
        throw new ApiError(response.status, message, data);
    }
    return data as T;

}

const TOKEN_KEY = "student-dashboard-token";

export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
}

export const AUTH_EXPIRED_EVENT = "auth:expired";
function handleUnauthorized() {
    setToken(null);
    window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
}