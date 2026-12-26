import AdminHeader from "@/components/admin/adminHeader";
import AdminSidebar from "@/components/admin/adminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
    return (
        <div className="flex h-screen flex-col overflow-hidden">
            <AdminHeader />

            <div className="flex flex-1 min-h-0">
                <AdminSidebar />

                <main className="min-w-0 flex-1 overflow-y-auto p-6 bg-muted/40">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;