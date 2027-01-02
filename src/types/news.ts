import type { Category } from "./category";
import type { Comments } from "./comment";
import type { Settings } from "./settings";
import type { User } from "./users";

export interface News {
    _id: string,
    title: string,
    content: string,
    category: Category,
    author: User,
    image: {
        url: string,
        public_id: string
    },
    createdAt: string
}
export interface PaginationType {
    currentPage: number,
    totalPages: number,
    totalNews: number,
    limit: number
}

export interface GetNewsResponse {
    message: string,
    news: News[],
    categories: Category[],
    latestNews: News[],
    settings: Settings,
    pagination: PaginationType
}

export interface GetNewsByCategoryResponse {
    message: string
    news: News[];
    pagination: PaginationType
}

export interface GetNewsByAuthorResponse {
    message: string;
    news: News[];
    pagination: PaginationType;
}

export interface getSingleNewsResponse {
    message: string,
    news: News,
    comments: Comments[]
}

export interface SearchNewsResponse {
    message: string,
    news: News[]
}