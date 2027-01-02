import { getSingleNews } from "@/api/public/news";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formattedDate } from "@/lib/date";
import type { News } from "@/types/news";
import {
    ArrowLeft,
    CalendarDays,
    Loader2,
    Newspaper,
    UserRound,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import CommentForm from "./sections/comments/comment-form";
import CommentList from "./sections/comment-list";
import type { Comments } from "@/types/comment";

export default function SingleNewsPage() {

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [news, setNews] = useState<News>();
    const [comments, setcomments] = useState<Comments[]>([]);

    const { id } = useParams();

    const fetchSingleNews = useCallback(async () => {
        if (!id) return;

        setLoading(true);
        setError("");

        try {
            const res = await getSingleNews(id);
            setNews(res.news);
            setcomments(res.comments)
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to fetch news"
            );
            setNews(undefined);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchSingleNews();
    }, [fetchSingleNews]);

    if (loading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center gap-2 py-20">
                    <Loader2 size={20} className="animate-spin" />
                    <span className="text-sm text-muted-foreground">
                        Loading article...
                    </span>
                </CardContent>
            </Card>
        );
    }

    if (error || !news) {
        return (
            <Card>
                <CardContent className="flex flex-col items-center gap-3 py-20">
                    <Newspaper size={40} className="text-muted-foreground" />

                    <p className="text-sm text-destructive">
                        {error || "News not found"}
                    </p>

                    <Button variant="outline" onClick={fetchSingleNews}>
                        Retry
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <article className="mx-auto max-w-4xl">

            {/* Back Button */}
            <Link
                to="/"
                className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
            >
                <ArrowLeft size={16} />
                Back to News
            </Link>

            {/* Category */}
            <div className="mb-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
                    {news.category?.name}
                </span>
            </div>

            {/* Title */}
            <h1 className="mb-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                {news.title}
            </h1>

            {/* Author and Date */}
            <div className="mb-5 flex flex-wrap items-center gap-5 border-y py-3 text-sm text-muted-foreground">

                <NavLink to={`/author/${news.author._id}`} className="flex items-center gap-2 hover:text-primary">
                    <UserRound size={18} />
                    <span>
                        {news.author?.fullname || "Unknown Author"}
                    </span>
                </NavLink>

                <div className="flex items-center gap-2">
                    <CalendarDays size={18} />
                    <span>{formattedDate(news.createdAt)}</span>
                </div>

            </div>

            {/* Featured Image & Content */}
            <div className="flow-root">
                {news.image && (
                    <div className="mb-6 overflow-hidden rounded-2xl bg-muted md:float-left md:mb-4 md:mr-6 md:w-80 lg:w-96">
                        <img
                            src={news.image.url}
                            alt={news.title}
                            className="aspect-[4/3] w-full object-cover"
                        />
                    </div>
                )}

                {/* Article Description */}
                <div className="whitespace-pre-wrap text-base leading-8 text-foreground">
                    {news.content}
                </div>
            </div>

            {/* Comment Form */}
            <CommentForm />

            {/* Approved Comments */}
            {comments.length > 0 && <CommentList comments={comments} />}

        </article>
    );
}
