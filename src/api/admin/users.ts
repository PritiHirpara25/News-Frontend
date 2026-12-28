import { config } from "@/config/config";
import type {
    CreateUserPayload,
    CreateUserResponse,
    DeleteUserResponse,
    GetUsersResponse,
    UpdateUserPayload,
    UpdateUserResponse,
} from "@/types/users";

const API_URL = config.API_URL;

export async function getAllUsers(): Promise<GetUsersResponse> {
    const res = await fetch(`${API_URL}/api/admin/users`, {
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch users");
    }

    return data;
}

export async function createUser(payload: CreateUserPayload): Promise<CreateUserResponse> {
    const res = await fetch(`${API_URL}/api/admin/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create user");
    }

    return data;
}

export async function updateUser(
    id: string,
    payload: UpdateUserPayload
): Promise<UpdateUserResponse> {
    const res = await fetch(`${API_URL}/api/admin/users/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update user");
    }

    return data;
}

export async function deleteUser(id: string): Promise<DeleteUserResponse> {
    const res = await fetch(`${API_URL}/api/admin/users/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete user");
    }

    return data;
}
