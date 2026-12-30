import { useState } from "react";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { createUser } from "@/api/admin/users";
import type { CreateUserPayload, UserRole } from "@/types/users";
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

interface CreateUserFormProps {
    onSuccess?: () => void;
}

const initialFormState: CreateUserPayload = {
    fullname: "",
    username: "",
    password: "",
    role: "author",
};

export default function CreateUserForm({ onSuccess }: CreateUserFormProps) {
    const [data, setData] = useState<CreateUserPayload>(initialFormState);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<any>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev: any) => ({
            ...prev,
            [name]: ""
        }));
    };

    const handleRoleChange = (value: UserRole | null) => {
        if (!value) return;

        setData((prev) => ({
            ...prev,
            role: value,
        }));

        setErrors((prev: any) => ({
            ...prev,
            role: ""
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        try {
            await createUser(data);

            setData(initialFormState);
            setShowPassword(false);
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
                <Label htmlFor="fullname">
                    Full Name
                </Label>

                <Input
                    id="fullname"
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

            {/* Username */}
            <div className="space-y-2">
                <Label htmlFor="username">
                    Username
                </Label>

                <Input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Enter username"
                    autoComplete="username"
                    required
                    className="h-11 rounded-xl"
                    value={data.username}
                    onChange={handleChange}
                />

                {errors.username && (
                    <p className="text-sm text-destructive">{errors.username}</p>
                )}
            </div>

            {/* Password */}
            <div className="space-y-2">
                <Label htmlFor="password">
                    Password
                </Label>

                <div className="relative">
                    <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        autoComplete="new-password"
                        required
                        className="h-11 rounded-xl pr-11"
                        value={data.password}
                        onChange={handleChange}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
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
                <Label htmlFor="role">
                    Role
                </Label>

                <Select
                    name="role"
                    items={ROLE_LABELS}
                    value={data.role}
                    onValueChange={handleRoleChange}
                    required
                >
                    <SelectTrigger id="role" className="h-11 rounded-xl">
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
                        Creating...
                    </>
                ) : (
                    <>
                        <UserPlus size={17} className="mr-2" />
                        Create User
                    </>
                )}
            </Button>

        </form>
    );
}
