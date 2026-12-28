import { useEffect, useState } from "react";
import { FolderOpen, FolderPlus, Loader2 } from "lucide-react";

import { getAllCategory } from "@/api/admin/category";
import { toast } from "@/components/toaster";
import type { Category } from "@/types/category";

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

import CategoryTable from "./sections/category-table";
import CreateCategoryForm from "./sections/create-category-form";
import DeleteCategoryDialog from "./sections/delete-category-dialog";
import EditCategoryForm from "./sections/edit-category-form";

const CategoriesPage = () => {
    const [open, setOpen] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [categoryToEdit, setCategoryToEdit] = useState<Category | null>(null);
    const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
        null
    );

    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await getAllCategory();
            setCategories(res.categories);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to fetch categories"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleCategoryCreated = () => {
        setOpen(false);
        toast.add({ title: "Category created successfully", type: "success" });
        fetchCategories();
    };

    const handleEditCategory = (category: Category) => {
        setCategoryToEdit(category);
    };

    const handleCategoryUpdated = () => {
        setCategoryToEdit(null);
        toast.add({ title: "Category updated successfully", type: "success" });
        fetchCategories();
    };

    const handleDeleteCategory = (category: Category) => {
        setCategoryToDelete(category);
    };

    const handleCategoryDeleted = () => {
        setCategoryToDelete(null);
        toast.add({ title: "Category deleted successfully", type: "success" });
        fetchCategories();
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Categories</h1>
                    <p className="text-sm text-muted-foreground">
                        Manage news categories and descriptions.
                    </p>
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger render={<Button />}>
                        <FolderPlus size={17} />
                        Create Category
                    </SheetTrigger>

                    <SheetContent side="right" className="w-full sm:max-w-md">
                        <SheetHeader>
                            <SheetTitle>Create Category</SheetTitle>
                            <SheetDescription>
                                Add a new news category.
                            </SheetDescription>
                        </SheetHeader>

                        <div className="px-6">
                            <CreateCategoryForm onSuccess={handleCategoryCreated} />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Content */}
            {loading ? (
                <Card>
                    <CardContent className="flex items-center justify-center gap-2 py-12">
                        <Loader2 size={18} className="animate-spin" />
                        Loading categories...
                    </CardContent>
                </Card>
            ) : error ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <p className="text-sm text-destructive">{error}</p>
                        <Button variant="outline" onClick={fetchCategories}>
                            Retry
                        </Button>
                    </CardContent>
                </Card>
            ) : categories.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <FolderOpen size={40} className="text-muted-foreground" />
                        <h2 className="font-semibold">No categories found</h2>
                        <p className="text-sm text-muted-foreground">
                            Create your first news category.
                        </p>
                        <Button onClick={() => setOpen(true)}>
                            <FolderPlus size={17} />
                            Create Category
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <CategoryTable
                    categories={categories}
                    onEdit={handleEditCategory}
                    onDelete={handleDeleteCategory}
                />
            )}

            {/* Edit Category Sheet */}
            <Sheet
                open={Boolean(categoryToEdit)}
                onOpenChange={(isOpen) => {
                    if (!isOpen) setCategoryToEdit(null);
                }}
            >
                <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader>
                        <SheetTitle>Edit Category</SheetTitle>
                        <SheetDescription>
                            Update category details.
                        </SheetDescription>
                    </SheetHeader>

                    {categoryToEdit && (
                        <div className="px-6">
                            <EditCategoryForm
                                key={categoryToEdit._id}
                                category={categoryToEdit}
                                onSuccess={handleCategoryUpdated}
                            />
                        </div>
                    )}
                </SheetContent>
            </Sheet>

            {/* Delete Confirmation Dialog */}
            <DeleteCategoryDialog
                category={categoryToDelete}
                open={Boolean(categoryToDelete)}
                onOpenChange={(isOpen) => {
                    if (!isOpen) setCategoryToDelete(null);
                }}
                onSuccess={handleCategoryDeleted}
            />

        </div>
    );
};

export default CategoriesPage;
