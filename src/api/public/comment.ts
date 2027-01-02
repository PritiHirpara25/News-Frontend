import { config } from "@/config/config";
import apiRequest from "@/lib/api";
import type { AddCommentPayload, AddCommentResponse } from "@/types/comment";

const API_URL = config.API_URL + "/api/comments";

export const addComment = async (id: string, payload: AddCommentPayload): Promise<AddCommentResponse> => {
    return await apiRequest(`${API_URL}/${id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
}