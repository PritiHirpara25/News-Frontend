import { config } from "@/config/config";

const API_URL = config.API_URL + "/api/admin";

export const getDashboardData = async () => {

    const res = await fetch(`${API_URL}/dashboard`,{
        credentials:"include"
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch dashboard data");
    }

    return data;
}