import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginFormData {
    username: string;
    password: string;
}

const initialFormState: LoginFormData = {
    username: "",
    password: "",
};

export default function LoginForm() {
    const [data, setData] = useState<LoginFormData>(initialFormState);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(data);

        setData(initialFormState);
        setShowPassword(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Username */}
            <div className="space-y-2">
                <Label htmlFor="username">
                    Username
                </Label>

                <Input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Enter your username"
                    autoComplete="username"
                    required
                    className="h-11 rounded-xl"
                    value={data.username}
                    onChange={handleChange}
                />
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
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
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
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                className="h-11 w-full rounded-xl text-sm font-semibold"
            >
                <LockKeyhole size={17} className="mr-2" />
                Sign In
            </Button>

        </form>
    );
}