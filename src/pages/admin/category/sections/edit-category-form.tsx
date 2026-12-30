import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import { updateCategory } from "@/api/admin/category";
import type { Category, UpdateCategoryPayload } from "@/types/category";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface EditCategoryFormProps {
    category: Category;
    onSuccess?: () => void;
}

export default function EditCategoryForm({
    category,
    onSuccess,
}: EditCategoryFormProps) {
    const [data, setData] = useState<UpdateCategoryPayload>({
        name: category.name,
        description: category.description,
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<any>({});

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev: any) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        try {
            await updateCategory(category._id, data);
            onSuccess?.();
        } catch (err: any) {
            setErrors(err.errors || {});
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Category Name */}
            <div className="space-y-2">
                <Label htmlFor="edit-name">
                    Name
                </Label>

                <Input
                    id="edit-name"
                    name="name"
                    type="text"
                    placeholder="Enter category name"
                    required
                    className="h-11 rounded-xl"
                    value={data.name}
                    onChange={handleChange}
                />

                {errors.name && (
                    <p className="text-sm text-destructive">{errors.name}</p>
                )}
            </div>

            {/* Description */}
            <div className="space-y-2">
                <Label htmlFor="edit-description">
                    Description
                </Label>

                <Textarea
                    id="edit-description"
                    name="description"
                    placeholder="Enter category description"
                    rows={4}
                    className="min-h-28 rounded-xl p-3"
                    value={data.description}
                    onChange={handleChange}
                />

                {errors.description && (
                    <p className="text-sm text-destructive">{errors.description}</p>
                )}
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                disabled={loading}
                className="h-11 w-full rounded-xl text-sm font-semibold"
            >
                {loading ? (
                    <>
                        <Loader2 size={17} className="mr-2 animate-spin" />
                        Updating...
                    </>
                ) : (
                    <>
                        <Save size={17} className="mr-2" />
                        Update Category
                    </>
                )}
            </Button>

        </form>
    );
}
