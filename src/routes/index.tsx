import { AdminGuestRoute, ProtectedRoute } from "@/components/admin-route";
import NotFound from "@/components/not-found";
import AdminLayout from "@/layouts/adminLayout";
import PublicLayout from "@/layouts/publicLayout";
import Articles from "@/pages/admin/article";
import Login from "@/pages/admin/auth/login";
import Categories from "@/pages/admin/category";
import Comments from "@/pages/admin/comments";
import Dashboard from "@/pages/admin/dashboard";
import Setting from "@/pages/admin/settings";
import Users from "@/pages/admin/users";
import Home from "@/pages/public/home";
import SingleUser from "@/pages/public/single-user";
import { createBrowserRouter, Navigate } from "react-router-dom";

const router = createBrowserRouter([
    // Admin Login
    {
        element: <AdminGuestRoute />,
        children: [
            {
                path: "/admin/login",
                element: <Login />,
            },
        ],
    },
    {
        path: '/admin',
        element: <ProtectedRoute />,
        children: [
            {
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element: <Navigate to="dashboard" replace />,
                    },
                    {
                        path: "dashboard",
                        element: <Dashboard />,
                    },
                    {
                        path: "articles",
                        element: <Articles />,
                    },
                    {
                        path: "categories",
                        element: <Categories />,
                    },
                    {
                        path: "users",
                        element: <Users />,
                    },
                    {
                        path: "comments",
                        element: <Comments />,
                    },
                    {
                        path: "settings",
                        element: <Setting />,
                    },
                ],
            },
        ],
    },
    // Public Routes
    {
        path: "/",
        element: <PublicLayout />,
        children: [
            {
                index: true,
                element: <Home />,
                handle: { title: "Home" },
            },
            {
                path: "users/:id",
                element: <SingleUser />,
                handle: { title: "Single User" },
            },
        ],
    },
    // Not Found
    {
        path: "*",
        element: <NotFound />,
        handle: ""
    }
])

export default router;