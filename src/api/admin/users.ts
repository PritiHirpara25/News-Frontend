import { config } from "@/config/config";
import type {
    CreateUserPayload,
    CreateUserResponse,
    DeleteUserResponse,
    GetUsersResponse,
    UpdateUserPayload,
    UpdateUserResponse,
} from "@/types/users";
import apiRequest from '@/lib/api';

const API_URL = config.API_URL + "/api/admin/users";

export async function getAllUsers(): Promise<GetUsersResponse> {
    return await apiRequest(`${API_URL}`);
}

export async function createUser(payload: CreateUserPayload): Promise<CreateUserResponse> {
    return await apiRequest(`${API_URL}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
}

export async function updateUser(id: string, payload: UpdateUserPayload): Promise<UpdateUserResponse> {
    return await apiRequest(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
}

export async function deleteUser(id: string): Promise<DeleteUserResponse> {
    return await apiRequest(`${API_URL}/${id}`, {
        method: "DELETE"
    });
}
