const apiRequest = async (url: string, options: RequestInit = {}) => {

    let res: Response;

    try {
        res = await fetch(url, {
            ...options,
            credentials: "include"
        });
    } catch {
        throw new Error("Network error, please try again")
    }

    let data;

    try {
        data = await res.json();
    } catch {
        data = null;
    }

    if (res.status === 401) {
        onUnauthorized?.();
    }

    if (!res.ok) {
        const error = new Error(data?.message || "Request failed");
        (error as any).errors = data?.errors;
        throw error;
    }

    return data;
}

export default apiRequest;


let onUnauthorized: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: () => void) => {
    onUnauthorized = handler;
};