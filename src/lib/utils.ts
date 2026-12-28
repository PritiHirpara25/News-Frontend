import type { UserRole } from "@/types/users"

export { cn } from "cn"

export const ROLE_LABELS: Record<UserRole, string> = {
    admin: "Administrator",
    author: "Author",
}

/** Returns the display label for a user role (e.g. "Administrator" or "Author"). */
export function formatUserRole(role?: UserRole | null): string {
    if (!role) return ""
    return ROLE_LABELS[role] ?? role
}
