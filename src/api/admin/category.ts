import { config } from "@/config/config";
import apiRequest from "@/lib/api";
import type {
    CreateCategoryPayload,
    CreateCategoryResponse,
    DeleteCategoryResponse,
    GetCategoryResponse,
    UpdateCategoryPayload,
    UpdateCategoryResponse,
} from "@/types/category";

const API_URL = config.API_URL + "/api/admin/category";

export async function getAllCategory(): Promise<GetCategoryResponse> {
    return await apiRequest(`${API_URL}`);
}

export async function createCategory(payload: CreateCategoryPayload): Promise<CreateCategoryResponse> {
    return await apiRequest(`${API_URL}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
}

export async function updateCategory(
    id: string,
    payload: UpdateCategoryPayload
): Promise<UpdateCategoryResponse> {
    return await apiRequest(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
}

export async function deleteCategory(id: string): Promise<DeleteCategoryResponse> {
    return await apiRequest(`${API_URL}/${id}`, {
        method: "DELETE",
    });
}
