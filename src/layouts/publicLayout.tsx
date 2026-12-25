import PublicHeader from "@/components/public/publicHeader";
import PublicSidebar from "@/components/public/publicSidebar";
import { Outlet } from "react-router-dom";

const PublicLayout = () => {
    return (
        <div className="flex h-screen flex-col overflow-hidden">
            <PublicHeader />

            <div className="flex flex-1 min-h-0">
                <PublicSidebar />

                <main className="min-w-0 flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default PublicLayout;