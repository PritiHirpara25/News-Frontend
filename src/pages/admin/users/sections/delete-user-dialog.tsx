import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deleteUser } from "@/api/admin/users";
import type { User } from "@/types/users";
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

interface DeleteUserDialogProps {
    user: User | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export default function DeleteUserDialog({
    user,
    open,
    onOpenChange,
    onSuccess,
}: DeleteUserDialogProps) {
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
        if (!user) return;

        setError("");
        setLoading(true);

        try {
            await deleteUser(user._id);
            onSuccess();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to delete user"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete User</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to delete{" "}
                        <span className="font-semibold text-foreground">
                            {user?.fullname}
                        </span>{" "}
                        ({user?.username})? This action cannot be undone.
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
