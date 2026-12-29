import { getAllArticles } from "@/api/admin/article";
import { toast } from "@/components/toaster";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import type { Article } from "@/types/article";
import { FilePlus, FileText, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import ArticleTable from "./sections/article-table";
import CreateArticleForm from "./sections/create-article-form";
import DeleteArticleDialog from "./sections/delete-article-dialog";
import EditArticleForm from "./sections/edit-article-form";

const ArticlesPage = () => {

    const [open, setOpen] = useState(false);
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [articleToEdit, setArticleToEdit] = useState<Article | null>(null);
    const [articleToDelete, setArticleToDelete] = useState<Article | null>(null);

    const fetchArticles = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await getAllArticles();
            setArticles(res.articles);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to fetch articles"
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchArticles();
    }, []);

    const handleArticleCreated = () => {
        setOpen(false);
        toast.add({ title: "Article created successfully", type: "success", });
        fetchArticles();
    };

    const handleEditArticle = (article: Article) => {
        setArticleToEdit(article);
    };

    const handleArticleUpdated = () => {
        setArticleToEdit(null);
        toast.add({ title: "Article updated successfully", type: "success" });
        fetchArticles();
    };

    const handleDeleteArticle = (article: Article) => {
        setArticleToDelete(article);
    };

    const handleArticleDeleted = () => {
        setArticleToDelete(null);
        toast.add({ title: "Article deleted successfully", type: "success", });
        fetchArticles();
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Articles</h1>
                    <p className="text-sm text-muted-foreground">
                        Manage news articles and categories.
                    </p>
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger render={<Button />}>
                        <FilePlus size={17} />
                        Create Article
                    </SheetTrigger>

                    <SheetContent
                        side="right"
                        className="w-full overflow-y-auto sm:max-w-md"
                    >
                        <SheetHeader>
                            <SheetTitle>Create Article</SheetTitle>
                            <SheetDescription>
                                Add a new news article.
                            </SheetDescription>
                        </SheetHeader>

                        <div className="px-6 pb-6">
                            <CreateArticleForm
                                onSuccess={handleArticleCreated}
                            />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Content */}
            {loading ? (
                <Card>
                    <CardContent className="flex items-center justify-center gap-2 py-12">
                        <Loader2 size={18} className="animate-spin" />
                        Loading articles...
                    </CardContent>
                </Card>
            ) : error ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <p className="text-sm text-destructive">{error}</p>

                        <Button variant="outline" onClick={fetchArticles}>
                            Retry
                        </Button>
                    </CardContent>
                </Card>
            ) : articles.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <FileText size={40} className="text-muted-foreground" />

                        <h2 className="font-semibold">No articles found</h2>

                        <p className="text-sm text-muted-foreground">
                            Create your first news article.
                        </p>

                        <Button onClick={() => setOpen(true)}>
                            <FilePlus size={17} />
                            Create Article
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <ArticleTable
                    articles={articles}
                    onEdit={handleEditArticle}
                    onDelete={handleDeleteArticle}
                />
            )}

            {/* Edit Article Sheet */}
            <Sheet
                open={Boolean(articleToEdit)}
                onOpenChange={(isOpen) => {
                    if (!isOpen) setArticleToEdit(null);
                }}
            >
                <SheetContent
                    side="right"
                    className="w-full overflow-y-auto sm:max-w-md"
                >
                    <SheetHeader>
                        <SheetTitle>Edit Article</SheetTitle>
                        <SheetDescription>
                            Update article details.
                        </SheetDescription>
                    </SheetHeader>

                    {articleToEdit && (
                        <div className="px-6 pb-6">
                            <EditArticleForm
                                key={articleToEdit._id}
                                article={articleToEdit}
                                onSuccess={handleArticleUpdated}
                            />
                        </div>
                    )}
                </SheetContent>
            </Sheet>

            {/* Delete Confirmation Dialog */}
            <DeleteArticleDialog
                article={articleToDelete}
                open={Boolean(articleToDelete)}
                onOpenChange={(isOpen) => {
                    if (!isOpen) setArticleToDelete(null);
                }}
                onSuccess={handleArticleDeleted}
            />
        </div>
    );
};

export default ArticlesPage;