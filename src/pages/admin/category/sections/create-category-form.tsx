import { createCategory } from "@/api/admin/category";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CreateCategoryPayload } from "@/types/category";
import { FolderPlus, Loader2 } from "lucide-react";
import { useState } from "react";

interface CreateCategoryFormProps {
    onSuccess?: () => void;
}

const initialFormState: CreateCategoryPayload = {
    name: "",
    description: "",
};

export default function CreateCategoryForm({ onSuccess }: CreateCategoryFormProps) {

    const [data, setData] = useState<CreateCategoryPayload>(initialFormState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await createCategory(data);

            setData(initialFormState);
            onSuccess?.();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to create category"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Category Name */}
            <div className="space-y-2">
                <Label htmlFor="name">
                    Name
                </Label>

                <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter category name"
                    required
                    className="h-11 rounded-xl"
                    value={data.name}
                    onChange={handleChange}
                />
            </div>

            {/* Description */}
            <div className="space-y-2">
                <Label htmlFor="description">
                    Description
                </Label>

                <Textarea
                    id="description"
                    name="description"
                    placeholder="Enter category description"
                    rows={4}
                    className="min-h-28 rounded-xl p-3"
                    value={data.description}
                    onChange={handleChange}
                />
            </div>

            {/* Error Message */}
            {error && (
                <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                </p>
            )}

            {/* Submit Button */}
            <Button
                type="submit"
                disabled={loading}
                className="h-11 w-full rounded-xl text-sm font-semibold"
            >
                {loading ? (
                    <>
                        <Loader2 size={17} className="mr-2 animate-spin" />
                        Creating...
                    </>
                ) : (
                    <>
                        <FolderPlus size={17} className="mr-2" />
                        Create Category
                    </>
                )}
            </Button>

        </form>
    );
}
