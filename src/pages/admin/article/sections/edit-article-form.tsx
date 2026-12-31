import { useEffect, useState } from "react";
import { ImagePlus, Loader2, Save, X } from "lucide-react";

import type { Article, ArticleFormData } from "@/types/article";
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
import { getAllCategory } from "@/api/admin/category";
import { updateArticle } from "@/api/admin/article";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

interface EditArticleFormProps {
    article: Article;
    onSuccess?: () => void;
}

export default function EditArticleForm({ article, onSuccess }: EditArticleFormProps) {

    const [data, setData] = useState<ArticleFormData>({
        title: article.title,
        content: article.content,
        category: article.category._id,
        image: null,
    });
    const [categories, setCategories] = useState<Category[]>([]);
    const [preview, setPreview] = useState(article.image?.url ?? "");
    const [errors, setErrors] = useState<any>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await getAllCategory();
                setCategories(res.categories);
            } catch (err: any) {
                setErrors(err.errors || {});
            }
        }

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

        setErrors((prev: any) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleCategoryChange = (value: string | null) => {
        if (!value) return;

        setData((prev) => ({
            ...prev,
            category: value,
        }));

        setErrors((prev: any) => ({
            ...prev,
            category: "",
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > MAX_IMAGE_SIZE) {
            setErrors((prev: any) => ({
                ...prev,
                image: "Image size must be less than 5MB",
            }));
            e.target.value = "";
            return;
        }

        setData((prev) => ({
            ...prev,
            image: file,
        }));

        setErrors((prev: any) => ({
            ...prev,
            image: "",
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
        setErrors({});

        if (!data.image && !preview) {
            setErrors({ image: "Please upload an image" });
            return;
        }

        setLoading(true);

        try {
            await updateArticle(article._id, data);
            onSuccess?.();
            setPreview("");
        } catch (err: any) {
            setErrors(
                err.errors || {
                    general: err.message || "Failed to update article",
                }
            );
        } finally {
            setLoading(false);
        }

    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Title */}
            <div className="space-y-2">
                <Label htmlFor="edit-title">Title</Label>

                <Input
                    id="edit-title"
                    name="title"
                    type="text"
                    placeholder="Enter article title"
                    required
                    className="h-11 rounded-xl"
                    value={data.title}
                    onChange={handleChange}
                />

                {errors.title && (
                    <p className="text-sm text-destructive">{errors.title}</p>
                )}
            </div>

            {/* Description (content) */}
            <div className="space-y-2">
                <Label htmlFor="edit-content">Description</Label>

                <Textarea
                    id="edit-content"
                    name="content"
                    placeholder="Enter article description..."
                    rows={4}
                    required
                    className="min-h-28 rounded-xl p-3"
                    value={data.content}
                    onChange={handleChange}
                />

                {errors.content && (
                    <p className="text-sm text-destructive">{errors.content}</p>
                )}
            </div>

            {/* Category */}
            <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>

                <Select
                    name="category"
                    items={categoryLabels}
                    value={data.category || null}
                    onValueChange={handleCategoryChange}
                    required
                >
                    <SelectTrigger id="edit-category" className="h-11 rounded-xl">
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

                {errors.category && (
                    <p className="text-sm text-destructive">{errors.category}</p>
                )}
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
                <Label htmlFor="edit-image">Image</Label>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <label
                        htmlFor="edit-image"
                        className="flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-muted/30 transition hover:border-primary hover:bg-primary/5 sm:w-48"
                    >
                        <ImagePlus className="size-7 text-muted-foreground" />

                        <span className="text-sm font-medium text-muted-foreground">
                            Upload Image
                        </span>

                        <span className="text-xs text-muted-foreground">
                            PNG, JPG or WEBP (max 5MB)
                        </span>

                        <Input
                            id="edit-image"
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

                {errors.image && (
                    <p className="text-sm text-destructive">{errors.image}</p>
                )}
            </div>

            {errors.general && (
                <p className="text-sm text-destructive">{errors.general}</p>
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
                        Updating...
                    </>
                ) : (
                    <>
                        <Save size={17} className="mr-2" />
                        Update Article
                    </>
                )
                }
            </Button>

        </form>
    );
}
