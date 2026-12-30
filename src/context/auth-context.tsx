import { getProfile } from "@/api/admin/auth";
import { setUnauthorizedHandler } from "@/lib/api";
import type { getProfileResponse } from "@/types/auth";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type User = getProfileResponse["user"];

interface AuthContextType {
    user: User | null;
    loading: boolean;
    checkAuth: () => Promise<void>;
    clearAuth: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;

}

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const response = await getProfile();
            setUser(response.user);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    const clearAuth = () => {
        setUser(null);
    }

    useEffect(() => {
        checkAuth();
    }, [])

    useEffect(() => {
        setUnauthorizedHandler(clearAuth)
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, checkAuth, clearAuth }}>
            {children}
        </AuthContext.Provider>
    )
}
