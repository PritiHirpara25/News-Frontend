import type { User } from "./users";

export interface adminLoginPayload {
    username: string;
    password: string;
}

export interface adminLoginResponse {
    message: string;
}

export interface adminLogoutResponse {
    message: string;
}

export interface getProfileResponse {
    message: string;
    user: User;
}
