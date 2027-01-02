import { getNews } from "@/api/public/news";
import PublicHeader from "@/components/public/publicHeader";
import PublicSidebar from "@/components/public/publicSidebar";
import type { Category } from "@/types/category";
import type { News } from "@/types/news";
import type { Settings } from "@/types/settings";
import { useEffect, useState } from "react";
import { Outlet, useSearchParams } from "react-router-dom";

const PublicLayout = () => {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [news, setNews] = useState<News[]>([]);
    const [latestNews, setLatestNews] = useState<News[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [settings, setSettings] = useState<Settings | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [pagination, setPagination] = useState<{
        currentPage: number,
        totalPages: number,
        totalNews: number,
        limit: number
    }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const setPage = (newPage: number) => setSearchParams({ page: String(newPage) });
    const [limit] = useState(6);

    const fetchNews = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await getNews(page, limit);
            setNews(res.news);
            setCategories(res.categories);
            setLatestNews(res.latestNews);
            setSettings(res.settings);
            setPagination(res.pagination);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to fetch")
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchNews();
    }, [page])

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-background">

            {/* Header */}
            <PublicHeader
                onMenuClick={() => setIsSidebarOpen(true)}
                settings={settings}
            />

            <div className="relative flex min-h-0 flex-1">

                {/* Desktop Sidebar */}
                <div className="hidden md:block">
                    <PublicSidebar categories={categories} settings={settings} />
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
                                categories={categories}
                                settings={settings}
                            />
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 bg-muted/40">
                    <Outlet context={{ news, loading, error, fetchNews, latestNews, pagination, setPage }} />
                </main>

            </div>
        </div>
    );
};

export default PublicLayout;
