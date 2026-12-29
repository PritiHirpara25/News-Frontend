import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deleteArticle } from "@/api/admin/article";
import type { Article } from "@/types/article";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeleteArticleDialogProps {
    article: Article | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export default function DeleteArticleDialog({
    article,
    open,
    onOpenChange,
    onSuccess,
}: DeleteArticleDialogProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleOpenChange = (value: boolean) => {
        if (loading) return;

        if (!value) {
            setError("");
        }

        onOpenChange(value);
    };

    const handleDelete = async () => {
        if (!article) return;

        setError("");
        setLoading(true);

        try {
            await deleteArticle(article._id);
            onSuccess();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete article"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete Article</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to delete{" "}
                        <span className="font-semibold text-foreground">
                            {article?.title}
                        </span>
                        ? This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {error && (
                    <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {error}
                    </p>
                )}

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        type="button"
                        variant="destructive"
                        disabled={loading}
                        onClick={handleDelete}
                    >
                        {loading ? (
                            <>
                                <Loader2 size={15} className="animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 size={15} />
                                Delete
                            </>
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
