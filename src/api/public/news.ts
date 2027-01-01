import { config } from "@/config/config";
import apiRequest from "@/lib/api"
import type { GetNewsByAuthorResponse, GetNewsByCategoryResponse, GetNewsResponse, getSingleNewsResponse, SearchNewsResponse } from "@/types/news";

const API_URL = config.API_URL + "/api/news";

export const getNews = async (): Promise<GetNewsResponse> => {
    return await apiRequest(`${API_URL}`);
}

export const getNewsByCategory = async (slug: string): Promise<GetNewsByCategoryResponse> => {
    return await apiRequest(`${API_URL}/category/${slug}`)
}

export const getNewsByAuthor = async (id: string): Promise<GetNewsByAuthorResponse> => {
    return await apiRequest(`${API_URL}/author/${id}`)
}

export const getSingleNews = async (id: string): Promise<getSingleNewsResponse> => {
    return await apiRequest(`${API_URL}/${id}`)
}

export const searchNews = async (search: string): Promise<SearchNewsResponse> => {
    return await apiRequest(`${API_URL}/search?search=${encodeURIComponent(search)}`)
}