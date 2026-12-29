import { config } from "@/config/config";
import type {
    CreateArticlePayload,
    CreateArticleResponse,
    DeleteArticleResponse,
    GetArticlesResponse,
    UpdateArticlePayload,
    UpdateArticleResponse,
} from "@/types/article";

const API_URL = config.API_URL + "/api/admin/article";

export async function getAllArticles(): Promise<GetArticlesResponse> {
    const res = await fetch(`${API_URL}`, {
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch articles");
    }

    return data;
}

export async function createArticle(payload: CreateArticlePayload): Promise<CreateArticleResponse> {

    const formData = new FormData();

    formData.append("title", payload.title);
    formData.append("content", payload.content);
    formData.append("category", payload.category);
    formData.append("image", payload.image);

    const res = await fetch(`${API_URL}`, {
        method: "POST",
        credentials: "include",
        body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create article");
    }

    return data;
}

export async function updateArticle(id: string, payload: UpdateArticlePayload): Promise<UpdateArticleResponse> {

    const formData = new FormData();

    formData.append("title", payload.title);
    formData.append("content", payload.content);
    formData.append("category", payload.category);
    if (payload.image) {
        formData.append("image", payload.image);
    }

    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        credentials: "include",
        body: formData
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update article");
    }

    return data;

}

export async function deleteArticle(id: string): Promise<DeleteArticleResponse> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete article");
    }

    return data;
}
