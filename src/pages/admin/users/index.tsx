
import { useEffect, useState } from "react";
import { Loader2, UserPlus, Users } from "lucide-react";

import { getAllUsers } from "@/api/admin/users";
import { toast } from "@/components/toaster";
import type { User } from "@/types/users";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger,
} from "@/components/ui/sheet";

import CreateUserForm from "./sections/create-user-form";
import DeleteUserDialog from "./sections/delete-user-dialog";
import EditUserForm from "./sections/edit-user-form";
import UserTable from "./sections/user-table";

const UsersPage = () => {
    const [open, setOpen] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [userToEdit, setUserToEdit] = useState<User | null>(null);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await getAllUsers();
            setUsers(res.users);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to fetch users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleUserCreated = () => {
        setOpen(false);
        toast.add({ title: "User created successfully", type: "success" });
        fetchUsers();
    };

    const handleEditUser = (user: User) => {
        setUserToEdit(user);
    };

    const handleUserUpdated = () => {
        setUserToEdit(null);
        toast.add({ title: "User updated successfully", type: "success" });
        fetchUsers();
    };

    const handleDeleteUser = (user: User) => {
        setUserToDelete(user);
    };

    const handleUserDeleted = () => {
        setUserToDelete(null);
        toast.add({ title: "User deleted successfully", type: "success" });
        fetchUsers();
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Users</h1>
                    <p className="text-sm text-muted-foreground">
                        Manage admin and author accounts.
                    </p>
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger render={<Button />}>
                        <UserPlus size={17} />
                        Create User
                    </SheetTrigger>

                    <SheetContent side="right" className="w-full sm:max-w-md">
                        <SheetHeader>
                            <SheetTitle>Create User</SheetTitle>
                            <SheetDescription>
                                Add a new user account.
                            </SheetDescription>
                        </SheetHeader>

                        <div className="px-6">
                            <CreateUserForm onSuccess={handleUserCreated} />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Content */}
            {loading ? (
                <Card>
                    <CardContent className="flex items-center justify-center gap-2 py-12">
                        <Loader2 size={18} className="animate-spin" />
                        Loading users...
                    </CardContent>
                </Card>
            ) : error ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <p className="text-sm text-destructive">{error}</p>
                        <Button variant="outline" onClick={fetchUsers}>
                            Retry
                        </Button>
                    </CardContent>
                </Card>
            ) : users.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center gap-3 py-12">
                        <Users size={40} className="text-muted-foreground" />
                        <h2 className="font-semibold">No users found</h2>
                        <p className="text-sm text-muted-foreground">
                            Create your first admin or author account.
                        </p>
                        <Button onClick={() => setOpen(true)}>
                            <UserPlus size={17} />
                            Create User
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <UserTable
                    users={users}
                    onEdit={handleEditUser}
                    onDelete={handleDeleteUser}
                />
            )}

            {/* Edit User Sheet */}
            <Sheet
                open={Boolean(userToEdit)}
                onOpenChange={(isOpen) => {
                    if (!isOpen) setUserToEdit(null);
                }}
            >
                <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader>
                        <SheetTitle>Edit User</SheetTitle>
                        <SheetDescription>
                            Update user account details.
                        </SheetDescription>
                    </SheetHeader>

                    {userToEdit && (
                        <div className="px-6">
                            <EditUserForm
                                key={userToEdit._id}
                                user={userToEdit}
                                onSuccess={handleUserUpdated}
                            />
                        </div>
                    )}
                </SheetContent>
            </Sheet>

            {/* Delete Confirmation Dialog */}
            <DeleteUserDialog
                user={userToDelete}
                open={Boolean(userToDelete)}
                onOpenChange={(isOpen) => {
                    if (!isOpen) setUserToDelete(null);
                }}
                onSuccess={handleUserDeleted}
            />

        </div>
    );
};

export default UsersPage;
