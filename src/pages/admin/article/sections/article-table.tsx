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
import type { Article } from "@/types/article";
import { Pencil, Trash2 } from "lucide-react";

interface ArticleTableProps {
    articles: Article[];
    onEdit?: (article: Article) => void;
    onDelete?: (article: Article) => void;
}

export default function ArticleTable({ articles, onDelete, onEdit }: ArticleTableProps) {

    const formatDate = (date?: string) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <Card className="overflow-hidden rounded-2xl border py-0 shadow-sm">
            <Table>
                <TableHeader className="bg-muted/40">
                    <TableRow>
                        <TableHead className="w-20 px-6">Sr. No.</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Author Name</TableHead>
                        <TableHead className="px-6 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {articles.map((article, index) => (
                        <TableRow key={article._id}>
                            <TableCell className="px-6 py-4">
                                {index + 1}
                            </TableCell>

                            <TableCell className="px-6 py-4 font-medium">
                                {article.title}
                            </TableCell>

                            <TableCell className="px-6 py-4">
                                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                                    {article.category?.name ?? "—"}
                                </span>
                            </TableCell>

                            <TableCell className="px-6 py-4 text-muted-foreground">
                                {formatDate(article.createdAt)}
                            </TableCell>

                            <TableCell className="px-6 py-4 text-muted-foreground">
                                {article.author?.fullname ?? "—"}
                            </TableCell>

                            <TableCell className="px-6 py-4">
                                <div className="flex items-center justify-end gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onEdit?.(article)}
                                    >
                                        <Pencil size={14} />
                                        Edit
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => onDelete?.(article)}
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