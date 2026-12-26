import { Navigate, Outlet } from "react-router-dom";

// For authenticated users
export const ProtectedRoute = () => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
};


// For unauthenticated users
export const AdminGuestRoute = () => {
    const token = localStorage.getItem("token");

    if (token) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return <Outlet />;
};

