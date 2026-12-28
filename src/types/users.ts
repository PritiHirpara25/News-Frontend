export type UserRole = "author" | "admin";

export interface User {
    _id: string;
    fullname: string;
    username: string;
    role: UserRole;
}

export interface CreateUserPayload {
    fullname: string;
    username: string;
    password: string;
    role: UserRole;
}

export interface CreateUserResponse {
    message: string;
    user: User;
}

export interface GetUsersResponse {
    message: string;
    users: User[];
}

export interface DeleteUserResponse {
    message: string;
}

export interface UpdateUserPayload {
    fullname: string;
    password?: string;
    role: UserRole;
}

export interface UpdateUserResponse {
    message: string;
    user: User;
}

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

