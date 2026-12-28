import { Pencil, Trash2 } from "lucide-react";
import type { User } from "@/types/users";
import { formatUserRole } from "@/lib/utils";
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

interface UserTableProps {
    users: User[];
    onEdit?: (user: User) => void;
    onDelete?: (user: User) => void;
}

export default function UserTable({ users, onEdit, onDelete }: UserTableProps) {
    return (
        <Card className="overflow-hidden rounded-2xl border py-0 shadow-sm">
            <Table>
                <TableHeader className="bg-muted/40">
                    <TableRow className="hover:bg-transparent">
                        <TableHead className="w-16 px-6">No.</TableHead>
                        <TableHead className="px-6">Full Name</TableHead>
                        <TableHead className="px-6">Username</TableHead>
                        <TableHead className="px-6">Role</TableHead>
                        <TableHead className="px-6 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {users.map((user, index) => (
                        <TableRow key={user._id}>
                            <TableCell className="px-6 py-4 font-medium text-muted-foreground">
                                {index + 1}
                            </TableCell>

                            <TableCell className="px-6 py-4 font-medium">
                                {user.fullname}
                            </TableCell>

                            <TableCell className="px-6 py-4 text-muted-foreground">
                                {user.username}
                            </TableCell>

                            <TableCell className="px-6 py-4">
                                <span
                                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                        user.role === "admin"
                                            ? "bg-primary/10 text-primary"
                                            : "bg-muted text-muted-foreground"
                                    }`}
                                >
                                    {formatUserRole(user.role)}
                                </span>
                            </TableCell>

                            <TableCell className="px-6 py-4">
                                <div className="flex items-center justify-end gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onEdit?.(user)}
                                    >
                                        <Pencil size={14} />
                                        Edit
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => onDelete?.(user)}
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
