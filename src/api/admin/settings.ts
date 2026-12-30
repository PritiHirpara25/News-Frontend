import { config } from "@/config/config";
import apiRequest from "@/lib/api";
import type { GetSettingsResponse, UpdateSettingsPayload, UpdateSettingsResponse } from "@/types/settings";

const API_URL = config.API_URL + "/api/admin/settings";

export async function getSettingsData(): Promise<GetSettingsResponse> {
    return await apiRequest(`${API_URL}`);
}

export async function updateSettingsData(payload: UpdateSettingsPayload): Promise<UpdateSettingsResponse> {

    const formData = new FormData();

    formData.append("website_title", payload.website_title);
    if (payload.website_logo) {
        formData.append("website_logo", payload.website_logo);
    }
    formData.append("footer_description", payload.footer_description);

    return await apiRequest(`${API_URL}`, {
        method: "PUT",
        body: formData,
    });
}