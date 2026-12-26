
import { useState } from "react";

import PublicHeader from "@/components/public/publicHeader";
import PublicSidebar from "@/components/public/publicSidebar";

import { Outlet } from "react-router-dom";

const PublicLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-background">

            {/* Header */}
            <PublicHeader
                onMenuClick={() => setIsSidebarOpen(true)}
            />

            <div className="relative flex min-h-0 flex-1">

                {/* Desktop Sidebar */}
                <div className="hidden md:block">
                    <PublicSidebar />
                </div>

                {/* Mobile Sidebar Overlay */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 z-50 bg-black/40 md:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    >
                        <div
                            className="h-full w-72 max-w-[85%] animate-in slide-in-from-left duration-300"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <PublicSidebar
                                onClose={() => setIsSidebarOpen(false)}
                            />
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 bg-muted/40">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default PublicLayout;
