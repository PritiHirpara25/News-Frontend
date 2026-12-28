import { config } from "@/config/config";
import type { adminLoginPayload, adminLoginResponse, adminLogoutResponse, getProfileResponse } from "@/types/users";

const API_URL = config.API_URL;

export async function login(payload: adminLoginPayload): Promise<adminLoginResponse> {
    const res = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        credentials: "include"
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
}

export async function logout(): Promise<adminLogoutResponse> {
    const res = await fetch(`${API_URL}/api/admin/logout`, {
        method: "POST",
        credentials: "include"
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Logout failed");
    }

    return data;
}

export async function getProfile(): Promise<getProfileResponse> {
    const res = await fetch(`${API_URL}/api/admin/me`, { credentials: "include" });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch profile");
    }

    return data;
}