import NotFound from "@/components/not-found";
import ProtectedRoute from "@/components/protected-route";
import AdminLayout from "@/layouts/adminLayout";
import PublicLayout from "@/layouts/publicLayout";
import Articles from "@/pages/admin/articles";
import Login from "@/pages/admin/auth/login";
import Categories from "@/pages/admin/categories";
import Comments from "@/pages/admin/comments";
import Dashboard from "@/pages/admin/dashboard";
import Users from "@/pages/admin/users";
import Home from "@/pages/public/home";
import SingleUser from "@/pages/public/single-user";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
    {
        path: "/admin/login",
        element: <Login />,
    },
    {
        path: '/admin',
        element: <ProtectedRoute />,
        children: [
            {
                element: <AdminLayout />,
                children: [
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
                ],
            },
        ],
    },
    {
        path: "/",
        element: <PublicLayout />,
        children: [
            {
                index: true,
                element: <Home />,
                handle: { title: "Home" },
            },
            // {
            //     path: "users",
            //     element: <UserPage />,
            //     handle: { title: "Users" },
            // },
            {
                path: "users/:id",
                element: <SingleUser />,
                handle: { title: "Single User" },
            },
        ],
    },
    {
        path: "*",
        element: <NotFound />,
        handle: ""
    }
])

export default router;