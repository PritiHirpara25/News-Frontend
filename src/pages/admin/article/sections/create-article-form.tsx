import { useEffect, useState } from "react";
import { FilePlus, ImagePlus, Loader2, X } from "lucide-react";
import { createArticle } from "@/api/admin/article";
import { getAllCategory } from "@/api/admin/category";
import type { ArticleFormData } from "@/types/article";
import type { Category } from "@/types/category";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface CreateArticleFormProps {
    onSuccess?: () => void;
}

const initialFormState: ArticleFormData = {
    title: "",
    content: "",
    category: "",
    image: null,
};

export default function CreateArticleForm({ onSuccess }: CreateArticleFormProps) {
   
    const [data, setData] = useState<ArticleFormData>(initialFormState);
    const [preview, setPreview] = useState("");
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await getAllCategory();
                setCategories(res.categories);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Failed to fetch categories"
                );
            }
        };

        fetchCategories();
    }, []);

    const categoryLabels = Object.fromEntries(
        categories.map((category) => [category._id, category.name])
    );

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCategoryChange = (value: string | null) => {
        if (!value) return;

        setData((prev) => ({
            ...prev,
            category: value,
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setData((prev) => ({
            ...prev,
            image: file,
        }));

        setPreview(URL.createObjectURL(file));
        e.target.value = "";
    };

    const removeImage = () => {
        setData((prev) => ({
            ...prev,
            image: null,
        }));

        setPreview("");
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!data.image) {
            setError("Please upload an image");
            return;
        }

        setLoading(true);

        try {
            await createArticle({
                title: data.title,
                content: data.content,
                category: data.category,
                image: data.image,
            });

            setData(initialFormState);
            setPreview("");
            onSuccess?.();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to create article"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Title */}
            <div className="space-y-2">
                <Label htmlFor="title">Title</Label>

                <Input
                    id="title"
                    name="title"
                    type="text"
                    placeholder="Enter article title"
                    required
                    className="h-11 rounded-xl"
                    value={data.title}
                    onChange={handleChange}
                />
            </div>

            {/* Description (content) */}
            <div className="space-y-2">
                <Label htmlFor="content">Description</Label>

                <Textarea
                    id="content"
                    name="content"
                    placeholder="Enter article description..."
                    rows={4}
                    required
                    className="min-h-28 rounded-xl p-3"
                    value={data.content}
                    onChange={handleChange}
                />
            </div>

            {/* Category */}
            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>

                <Select
                    name="category"
                    items={categoryLabels}
                    value={data.category || null}
                    onValueChange={handleCategoryChange}
                    required
                >
                    <SelectTrigger id="category" className="h-11 rounded-xl">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>

                    <SelectContent>
                        {categories.map((category) => (
                            <SelectItem key={category._id} value={category._id}>
                                {category.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
                <Label htmlFor="image">Image</Label>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <label
                        htmlFor="image"
                        className="flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-muted/30 transition hover:border-primary hover:bg-primary/5 sm:w-48"
                    >
                        <ImagePlus className="size-7 text-muted-foreground" />

                        <span className="text-sm font-medium text-muted-foreground">
                            Upload Image
                        </span>

                        <span className="text-xs text-muted-foreground">
                            PNG, JPG or WEBP
                        </span>

                        <Input
                            id="image"
                            name="image"
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                    </label>

                    {preview && (
                        <div className="relative flex h-32 w-32 items-center justify-center rounded-xl border bg-muted/30 p-2">
                            <img
                                src={preview}
                                alt="Article preview"
                                className="h-full w-full rounded-lg object-cover"
                            />

                            <button
                                type="button"
                                onClick={removeImage}
                                className="absolute -right-2 -top-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-destructive text-white shadow transition hover:bg-destructive/90"
                                aria-label="Remove image"
                            >
                                <X size={15} />
                            </button>
                        </div>
                    )}
                </div>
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
                        <FilePlus size={17} className="mr-2" />
                        Create Article
                    </>
                )}
            </Button>

        </form>
    );
}
