import { config } from "@/config/config";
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
    const res = await fetch(`${API_URL}`, {
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch category");
    }

    return data;
}

export async function createCategory(payload: CreateCategoryPayload): Promise<CreateCategoryResponse> {
    const res = await fetch(`${API_URL}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create category");
    }

    return data;
}

export async function updateCategory(
    id: string,
    payload: UpdateCategoryPayload
): Promise<UpdateCategoryResponse> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update category");
    }

    return data;
}

export async function deleteCategory(id: string): Promise<DeleteCategoryResponse> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete category");
    }

    return data;
}
