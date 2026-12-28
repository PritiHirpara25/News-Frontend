import { Pencil, Trash2 } from "lucide-react";
import type { Category } from "@/types/category";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface CategoryTableProps {
    categories: Category[];
    onEdit?: (category: Category) => void;
    onDelete?: (category: Category) => void;
}

export default function CategoryTable({
    categories,
    onEdit,
    onDelete,
}: CategoryTableProps) {
    return (
        <Card className="overflow-hidden rounded-2xl border py-0 shadow-sm">
            <Table>
                <TableHeader className="bg-muted/40">
                    <TableRow className="hover:bg-transparent">
                        <TableHead className="w-16 px-6">No.</TableHead>
                        <TableHead className="px-6">Name</TableHead>
                        <TableHead className="px-6">Slug</TableHead>
                        <TableHead className="px-6">Description</TableHead>
                        <TableHead className="px-6 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {categories.map((category, index) => (
                        <TableRow key={category._id}>
                            <TableCell className="px-6 py-4 font-medium text-muted-foreground">
                                {index + 1}
                            </TableCell>

                            <TableCell className="px-6 py-4 font-medium">
                                {category.name}
                            </TableCell>

                            <TableCell className="px-6 py-4 text-muted-foreground">
                                {category.slug || "—"}
                            </TableCell>

                            <TableCell
                                className="max-w-xs truncate px-6 py-4 text-muted-foreground"
                                title={category.description}
                            >
                                {category.description}
                            </TableCell>

                            <TableCell className="px-6 py-4">
                                <div className="flex items-center justify-end gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onEdit?.(category)}
                                    >
                                        <Pencil size={14} />
                                        Edit
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => onDelete?.(category)}
                                    >
                                        <Trash2 size={14} />
                                        Delete
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
    );
}
