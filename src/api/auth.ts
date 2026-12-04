import { apiRequest, setToken } from "@/api/client";
import { useState } from "react";
import type { ReactNode } from "react";
import { login as apiLogin, logout as apiLogout } from "@/api/auth";
import { getToken } from "@/api/client";

type AuthContextValue = {
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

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