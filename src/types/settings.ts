export interface Settings {
    website_title: string;
    website_logo: {
        url: string;
        public_id: string;
    }
    footer_description: string
}

export interface GetSettingsResponse {
    message: string;
    settings: Settings | null;
}

export interface UpdateSettingsPayload {
    website_title: string;
    website_logo?: File | null
    footer_description: string
}

export interface UpdateSettingsResponse {
    message: string;
    settings: Settings;
} 