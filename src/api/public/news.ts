import { config } from "@/config/config";
import apiRequest from "@/lib/api"
import type { GetNewsByAuthorResponse, GetNewsByCategoryResponse, GetNewsResponse, getSingleNewsResponse, SearchNewsResponse } from "@/types/news";

const API_URL = config.API_URL + "/api/news";

export const getNews = async (page: number, limit?: number): Promise<GetNewsResponse> => {
    return await apiRequest(`${API_URL}?page=${page}&limit=${limit}`);
}

export const getNewsByCategory = async (slug: string, page: number, limit?: number): Promise<GetNewsByCategoryResponse> => {
    return await apiRequest(`${API_URL}/category/${slug}?page=${page}&limit=${limit}`)
}

export const getNewsByAuthor = async (id: string, page: number, limit?: number): Promise<GetNewsByAuthorResponse> => {
    return await apiRequest(`${API_URL}/author/${id}?page=${page}&limit=${limit}`)
}

export const getSingleNews = async (id: string): Promise<getSingleNewsResponse> => {
    return await apiRequest(`${API_URL}/${id}`)
}

export const searchNews = async (search: string): Promise<SearchNewsResponse> => {
    return await apiRequest(`${API_URL}/search?search=${encodeURIComponent(search)}`)
}