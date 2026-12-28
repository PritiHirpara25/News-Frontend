import { useAuth } from "@/context/auth-context";
import { Navigate, Outlet } from "react-router-dom";

// For authenticated users
export function ProtectedRoute() {

    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex h-screen items-center justify-center">
            Loading...
        </div>
    }

    if (!user) {
        return <Navigate to='/admin/login' replace />
    }

    return <Outlet />
}


// For unauthenticated users
export function AdminGuestRoute() {

    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex h-screen items-center justify-center">
            Loading...
        </div>
    }

    if (user) {
        return <Navigate to='/admin/dashboard' replace />
    }

    return <Outlet />

}

export function AdminRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    if (user.role !== "admin") {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return <Outlet />;
}

