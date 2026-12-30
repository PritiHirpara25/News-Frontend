import { config } from "@/config/config";
import apiRequest from "@/lib/api";

const API_URL = config.API_URL + "/api/admin";

export const getDashboardData = async () => {
    return await apiRequest(`${API_URL}/dashboard`);
}