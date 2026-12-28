
import { useAuth } from "@/context/auth-context";
import {
    ChevronRight,
    FileText,
    Folder,
    LayoutDashboard,
    MessageSquare,
    Settings,
    Users
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
    {
        title: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
        roles: ['admin', 'author']
    },
    {
        title: "Articles",
        path: "/admin/articles",
        icon: FileText,
        roles: ['admin', 'author']
    },
    {
        title: "Categories",
        path: "/admin/categories",
        icon: Folder,
        roles: ['admin']
    },
    {
        title: "Users",
        path: "/admin/users",
        icon: Users,
        roles: ['admin']
    },
    {
        title: "Comments",
        path: "/admin/comments",
        icon: MessageSquare,
        roles: ['admin', 'author']
    },
    {
        title: "Settings",
        path: "/admin/settings",
        icon: Settings,
        roles: ['admin']
    },
];

const AdminSidebar = () => {

    const { user } = useAuth();

    const filteredMenuItem = menuItems.filter((item) => {
        return item.roles.includes(user.role ?? "")
    })

    return (
        <aside className="flex h-full w-64 shrink-0 flex-col border-r border-gray-200 bg-white p-5">

            {/* Heading */}
            <div className="mb-6">
                <p className="px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                    Main Menu
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1">
                {filteredMenuItem.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive
                                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span className="flex items-center gap-3">
                                        <Icon size={19} />
                                        {item.title}
                                    </span>

                                    <ChevronRight
                                        size={16}
                                        className={isActive ? "opacity-100" : "opacity-0"}
                                    />
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom Info */}
            <div className="mt-8 rounded-2xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-800">
                    News CMS
                </p>
                <p className="mt-1 text-xs text-gray-400">
                    Content Management System
                </p>
            </div>

        </aside>
    );
};

export default AdminSidebar;
