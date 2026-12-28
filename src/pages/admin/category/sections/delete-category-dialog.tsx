import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deleteCategory } from "@/api/admin/category";
import type { Category } from "@/types/category";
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

interface DeleteCategoryDialogProps {
    category: Category | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export default function DeleteCategoryDialog({
    category,
    open,
    onOpenChange,
    onSuccess,
}: DeleteCategoryDialogProps) {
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
        if (!category) return;

        setError("");
        setLoading(true);

        try {
            await deleteCategory(category._id);
            onSuccess();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete category"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete Category</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to delete{" "}
                        <span className="font-semibold text-foreground">
                            {category?.name}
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
