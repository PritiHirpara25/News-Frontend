import { config } from "@/config/config";
import apiRequest from "@/lib/api";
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
    return await apiRequest(`${API_URL}`);
}

export async function createArticle(payload: CreateArticlePayload): Promise<CreateArticleResponse> {

    const formData = new FormData();

    formData.append("title", payload.title);
    formData.append("content", payload.content);
    formData.append("category", payload.category);
    formData.append("image", payload.image);

    return await apiRequest(`${API_URL}`, {
        method: "POST",
        body: formData,
    });
}

export async function updateArticle(id: string, payload: UpdateArticlePayload): Promise<UpdateArticleResponse> {

    const formData = new FormData();

    formData.append("title", payload.title);
    formData.append("content", payload.content);
    formData.append("category", payload.category);
    if (payload.image) {
        formData.append("image", payload.image);
    }

    return await apiRequest(`${API_URL}/${id}`, {
        method: "PUT",
        body: formData,
    });

}

export async function deleteArticle(id: string): Promise<DeleteArticleResponse> {
    return await apiRequest(`${API_URL}/${id}`, {
        method: "DELETE",
    });
}
