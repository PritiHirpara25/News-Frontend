import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Category } from "@/types/category";
import type { News, PaginationType } from "@/types/news";
import {
    Clock,
    Loader2,
    Newspaper,
    Search
} from "lucide-react";
import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import NewsCard from "./sections/news/news-card";
import RecentNewsCard from "./sections/news/recent-news-card";
import { searchNews } from "@/api/public/news";
import PageNavigator from "@/components/pageNavigator";

export default function Home() {

    const { news, loading, error, fetchNews, latestNews, pagination, setPage } = useOutletContext<{
        news: News[];
        categories: Category[];
        loading: boolean;
        error: string;
        latestNews: News[],
        pagination?: PaginationType;
        setPage: (page: number) => void;
        fetchNews: () => Promise<void>
    }>();

    const [search, setSearch] = useState("");
    const [searchResults, setSearchResults] = useState<News[] | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [serachError, setSearchError] = useState("");

    const handleSearch = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setPage(1)
        try {
            setSearchLoading(true);
            setSearchError("");

            const res = await searchNews(search.trim());
            setSearchResults(res.news);
        } catch (err) {
            setSearchError(
                err instanceof Error ? err.message : "Search failed"
            );
        } finally {
            setSearchLoading(false);
        }
    }

    const handleChange = (e) => {
        setSearch(e.target.value);

        if (!e.target.value.trim()) {
            setSearchResults(null);
        }
    }

    const displayNews = searchResults ?? news;

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl p-4">

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="mb-8">
                    <div className="mx-auto flex max-w-2xl items-center gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                            <Input
                                type="text"
                                placeholder="Search news..."
                                value={search}
                                onChange={handleChange}
                                className="h-12 w-full rounded-xl bg-white pl-12 shadow-xs"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={searchLoading}
                            className="h-12 rounded-xl px-6 font-medium"
                        >
                            {searchLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                "Search"
                            )}
                        </Button>
                    </div>
                    {serachError && (
                        <p className="mx-auto mt-2 max-w-2xl text-sm text-destructive">
                            {serachError}
                        </p>
                    )}
                </form>

                {/* Main Layout */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">

                    {loading ? (
                        <Card>
                            <CardContent className="flex items-center justify-center gap-2 py-16">
                                <Loader2 size={20} className="animate-spin" />
                                <span className="text-sm text-muted-foreground">
                                    Loading news...
                                </span>
                            </CardContent>
                        </Card>
                    ) : error ? (
                        <Card>
                            <CardContent className="flex flex-col items-center gap-3 py-16">
                                <Newspaper size={40} className="text-muted-foreground" />

                                <p className="text-sm text-destructive">
                                    {error}
                                </p>

                                <Button variant="outline" onClick={fetchNews}>
                                    Retry
                                </Button>
                            </CardContent>
                        </Card>
                    ) : news.length === 0 ? (
                        <Card>
                            <CardContent className="flex flex-col items-center gap-3 py-16">
                                <Newspaper size={40} className="text-muted-foreground" />

                                <h2 className="font-semibold">
                                    No news found
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    There are no published articles available yet.
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <>

                            {/* All News */}
                            <section className="min-w-0">

                                <div className="mb-6 flex items-center justify-between">
                                    <div>
                                        <p className="mb-1 text-sm font-medium text-primary">
                                            EXPLORE ARTICLES
                                        </p>

                                        <h2 className="text-2xl font-bold">
                                            All News
                                        </h2>
                                    </div>

                                    <span className="text-sm text-slate-500">
                                        {displayNews.length} Articles
                                    </span>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                    {displayNews.map((item) => (
                                        <NewsCard item={item} key={item._id} />
                                    ))}
                                </div>

                                <PageNavigator className="mt-8" pagination={pagination} setPage={setPage} />
                            </section>

                            {/* Recent News */}
                            <aside className="min-w-0">

                                <div className="mb-6">
                                    <p className="mb-1 text-sm font-medium text-primary">
                                        DON'T MISS OUT
                                    </p>

                                    <h2 className="text-2xl font-bold">
                                        Recent News
                                    </h2>

                                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                                        <Clock size={15} />
                                        Latest published articles
                                    </div>
                                </div>

                                <div className="flex flex-col divide-y rounded-xl border bg-white px-4">
                                    {latestNews.map((item) => (
                                        <RecentNewsCard item={item} key={item._id} />
                                    ))}
                                </div>

                            </aside>

                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
