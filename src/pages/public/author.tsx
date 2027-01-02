import { getNewsByAuthor } from "@/api/public/news";
import type { News, PaginationType } from "@/types/news";
import { useCallback, useEffect, useState } from "react"
import { useParams, useSearchParams } from "react-router-dom";
import NewsCard from "./sections/news/news-card";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageNavigator from "@/components/pageNavigator";

export default function AuthorPage() {

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [news, setNews] = useState<News[]>([]);
    
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const setPage = (newPage: number) => setSearchParams({ page: String(newPage) });
    const [pagination, setPagination] = useState<PaginationType>();
    const [limit] = useState(6);

    const { id } = useParams();

    const fetchNewsByAuthor = useCallback(async () => {
        if (!id) return;

        setLoading(true);
        setError("");
        try {
            const res = await getNewsByAuthor(id, page, limit);
            setNews(res.news);
            setPagination(res.pagination);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to fetch author news");
        } finally {
            setLoading(false);
        }
    }, [id, page, limit])

    useEffect(() => {
        fetchNewsByAuthor();
    }, [fetchNewsByAuthor]);

    return (
        <div>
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

                        <Button variant="outline" onClick={fetchNewsByAuthor}>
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
                            There are no published articles for this author yet.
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
                                    {news[0]?.author?.fullname
                                        ? `${news[0].author.fullname}'s News`
                                        : "Author News"}
                                </h2>
                            </div>

                            <span className="text-sm text-slate-500">
                                {news.length} Articles
                            </span>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {news.map((item) => (
                                <NewsCard item={item} key={item._id} />
                            ))}
                        </div>

                        <PageNavigator className="mt-8" pagination={pagination} setPage={setPage} />

                    </section>
                </>
            )}
        </div>
    )
}