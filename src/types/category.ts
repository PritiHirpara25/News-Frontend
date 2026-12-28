export interface Category {
    _id: string;
    name: string;
    description: string;
    slug?: string
}

export interface CreateCategoryPayload {
    name: string;
    description: string;
}

export interface CreateCategoryResponse {
    message: string;
    category: Category;
}

export interface DeleteCategoryResponse {
    message: string;
}

export interface GetCategoryResponse {
    message: string;
    categories: Category[];
}

export interface UpdateCategoryPayload {
    name: string;
    description: string;
}

export interface UpdateCategoryResponse {
    message: string;
    category: Category;
}