import AdminErrorPage from "@/components/admin-error-page";
import { AdminGuestRoute, AdminRoute, ProtectedRoute } from "@/components/admin-route";
import NotFound from "@/components/not-found";
import PublicErrorPage from "@/components/public-error-page";
import AdminLayout from "@/layouts/adminLayout";
import PublicLayout from "@/layouts/publicLayout";
import Articles from "@/pages/admin/article";
import Login from "@/pages/admin/auth/login";
import Categories from "@/pages/admin/category";
import Comments from "@/pages/admin/comments";
import Dashboard from "@/pages/admin/dashboard";
import Setting from "@/pages/admin/settings";
import Users from "@/pages/admin/users";
import AuthorPage from "@/pages/public/author";
import CategoryPage from "@/pages/public/category";
import Home from "@/pages/public/home";
import SingleNewsPage from "@/pages/public/single-news";
import { createBrowserRouter, Navigate } from "react-router-dom";

const router = createBrowserRouter([
    // Admin Routes
    {
        errorElement: <AdminErrorPage />,
        children: [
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
                                path: "comments",
                                element: <Comments />,
                            },
                            {
                                element: <AdminRoute />,
                                children: [
                                    {
                                        path: "categories",
                                        element: <Categories />,
                                    },
                                    {
                                        path: "users",
                                        element: <Users />,
                                    },
                                    {
                                        path: "settings",
                                        element: <Setting />,
                                    },
                                ],
                            }
                        ],
                    },
                ],
            },
        ]
    },

    // Public Routes
    {
        path: "/",
        element: <PublicLayout />,
        errorElement: <PublicErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
                handle: { title: "Home" },
            },
            {
                path: "category/:slug",
                element: <CategoryPage />
            },
            {
                path: "author/:id",
                element: <AuthorPage />,
            },
            {
                path: "news/:id",
                element: <SingleNewsPage />,
            },
        ],
    },

    // Not Found
    {
        path: "*",
        element: <NotFound />,
        handle: ""
    }
]);

export default router;