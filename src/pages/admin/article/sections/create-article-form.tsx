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

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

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
    const [errors, setErrors] = useState<any>({});

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await getAllCategory();
                setCategories(res.categories);
            } catch (err: any) {
                setErrors(err.errors || {});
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

        if (!data.image) {
            setErrors({ image: "Please upload an image" });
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
        } catch (err: any) {
            setErrors(
                err.errors || {
                    general: err.message || "Failed to create article",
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

                {errors.title && (
                    <p className="text-sm text-destructive">{errors.title}</p>
                )}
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

                {errors.content && (
                    <p className="text-sm text-destructive">{errors.content}</p>
                )}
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

                {errors.category && (
                    <p className="text-sm text-destructive">{errors.category}</p>
                )}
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
                            PNG, JPG or WEBP (max 5MB)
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
