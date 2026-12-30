import { useState } from "react";
import { Eye, EyeOff, Loader2, Save } from "lucide-react";
import { updateUser } from "@/api/admin/users";
import type { UpdateUserPayload, User, UserRole } from "@/types/users";
import { formatUserRole, ROLE_LABELS } from "@/lib/utils";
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

interface EditUserFormProps {
    user: User;
    onSuccess?: () => void;
}

export default function EditUserForm({ user, onSuccess }: EditUserFormProps) {
    const [data, setData] = useState({
        fullname: user.fullname,
        password: "",
        role: user.role,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<any>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleRoleChange = (value: UserRole | null) => {
        if (!value) return;

        setData((prev) => ({
            ...prev,
            role: value,
        }));

        setErrors((prev) => ({
            ...prev,
            role: "",
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        try {
            const payload: UpdateUserPayload = {
                fullname: data.fullname,
                role: data.role,
                ...(data.password.trim() ? { password: data.password } : {}),
            };

            await updateUser(user._id, payload);
            onSuccess?.();
        } catch (err) {
            setErrors(err.errors || {});
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div className="space-y-2">
                <Label htmlFor="edit-fullname">
                    Full Name
                </Label>

                <Input
                    id="edit-fullname"
                    name="fullname"
                    type="text"
                    placeholder="Enter full name"
                    autoComplete="name"
                    required
                    className="h-11 rounded-xl"
                    value={data.fullname}
                    onChange={handleChange}
                />

                {errors.fullname && (
                    <p className="text-sm text-destructive">{errors.fullname}</p>
                )}
            </div>

            {/* Username (Disabled) */}
            <div className="space-y-2">
                <Label htmlFor="edit-username">
                    Username
                </Label>

                <Input
                    id="edit-username"
                    name="username"
                    type="text"
                    value={user.username}
                    disabled
                    className="h-11 rounded-xl"
                />
            </div>

            {/* Password */}
            <div className="space-y-2">
                <Label htmlFor="edit-password">
                    Password
                </Label>

                <div className="relative">
                    <Input
                        id="edit-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Leave blank to keep current password"
                        autoComplete="new-password"
                        className="h-11 rounded-xl pr-11"
                        value={data.password}
                        onChange={handleChange}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground transition hover:text-foreground"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                </div>

                {errors.password && (
                    <p className="text-sm text-destructive">{errors.password}</p>
                )}
            </div>

            {/* Role */}
            <div className="space-y-2">
                <Label htmlFor="edit-role">
                    Role
                </Label>

                <Select
                    name="role"
                    items={ROLE_LABELS}
                    value={data.role}
                    onValueChange={handleRoleChange}
                    required
                >
                    <SelectTrigger id="edit-role" className="h-11 rounded-xl">
                        <SelectValue placeholder="Select a role" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="author">{formatUserRole("author")}</SelectItem>
                        <SelectItem value="admin">{formatUserRole("admin")}</SelectItem>
                    </SelectContent>
                </Select>

                {errors.role && (
                    <p className="text-sm text-destructive">{errors.role}</p>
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
                        Update User
                    </>
                )}
            </Button>

        </form>
    );
}
