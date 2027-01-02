export type commentStatus = "pending" | "approved" | "rejected"

export interface Comments {
    _id: string;
    name: string,
    email: string,
    content: string,
    status: commentStatus,
    article: string,
    createdAt: string
}

export interface AddCommentPayload {
    name: string,
    email: string,
    content: string,
    status: commentStatus
}

export interface AddCommentResponse {
    message: string,
    comment: Comments
}