
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    Loader2,
    LogOut,
    UserCircle
} from "lucide-react";
import Logo from "../logo";
import { useAuth } from "@/context/auth-context";
import { formatUserRole } from "@/lib/utils";
import { logout } from "@/api/admin/auth";
import { toast } from "@/components/toaster";

const AdminHeader = () => {

    const { user, clearAuth } = useAuth();
    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await logout();
            clearAuth();
            toast.add({ title: "Logged out successfully", type: "success" });
            navigate("/admin/login", { replace: true });
        } catch (err) {
            toast.add({
                title: err instanceof Error ? err.message : "Failed to logout",
                type: "error",
            });
        } finally {
            setLoggingOut(false);
        }
    }

    return (
        <header className="flex h-20 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">

            {/* Logo */}
            <Logo to="/admin/dashboard" />

            {/* Profile */}
            <div className="flex items-center gap-5">

                <button className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100">
                    <Bell size={21} />

                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                </button>

                <div className="hidden items-center gap-3 sm:flex">
                    <UserCircle size={38} className="text-primary" />

                    <div>
                        <p className="text-sm font-semibold text-gray-800">
                            {user?.fullname}
                        </p>
                        <p className="text-xs text-gray-400">
                            {formatUserRole(user?.role)}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className="rounded-xl p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                    title="Logout"
                    aria-label="Logout"
                    disabled={loggingOut}
                    onClick={handleLogout}
                >
                    {loggingOut ? (
                        <Loader2 size={20} className="animate-spin" />
                    ) : (
                        <LogOut size={20} />
                    )}
                </button>

            </div>
        </header>
    );
};

export default AdminHeader;
