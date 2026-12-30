import { config } from "@/config/config";
import apiRequest from "@/lib/api";
import type { adminLoginPayload, adminLoginResponse, adminLogoutResponse, getProfileResponse } from "@/types/auth";

const API_URL = config.API_URL;

export async function login(payload: adminLoginPayload): Promise<adminLoginResponse> {
    return await apiRequest(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
}

export async function logout(): Promise<adminLogoutResponse> {
    return await apiRequest(`${API_URL}/api/admin/logout`, {
        method: "POST",
    });
}

export async function getProfile(): Promise<getProfileResponse> {
    return await apiRequest(`${API_URL}/api/admin/me`);
}