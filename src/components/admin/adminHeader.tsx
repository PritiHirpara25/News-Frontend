
import {
    Bell,
    LogOut,
    UserCircle
} from "lucide-react";
import Logo from "../logo";

const AdminHeader = () => {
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
                            Admin
                        </p>
                        <p className="text-xs text-gray-400">
                            Administrator
                        </p>
                    </div>
                </div>

                <button
                    className="rounded-xl p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                    title="Logout"
                >
                    <LogOut size={20} />
                </button>

            </div>
        </header>
    );
};

export default AdminHeader;
