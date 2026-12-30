import { config } from "@/config/config";
import type { GetSettingsResponse, UpdateSettingsPayload, UpdateSettingsResponse } from "@/types/settings";

const API_URL = config.API_URL + "/api/admin/settings";

export async function getSettingsData(): Promise<GetSettingsResponse> {
    const res = await fetch(`${API_URL}`, {
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch settings");
    }

    return data;
}

export async function updateSettingsData(payload: UpdateSettingsPayload): Promise<UpdateSettingsResponse> {

    const formData = new FormData();

    formData.append("website_title", payload.website_title);
    if (payload.website_logo) {
        formData.append("website_logo", payload.website_logo);
    }
    formData.append("footer_description", payload.footer_description);

    const res = await fetch(`${API_URL}`, {
        method: "PUT",
        credentials: "include",
        body: formData
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update settings");
    }

    return data;
}