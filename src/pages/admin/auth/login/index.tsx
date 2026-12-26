import { Newspaper } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import LoginForm from "./sections/login-form";

const Login = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
            <Card className="w-full max-w-md rounded-2xl border shadow-lg [--card-spacing:--spacing(6)]">
                <CardHeader className="space-y-4 text-center">

                    {/* Logo */}
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Newspaper size={28} />
                    </div>

                    <div className="space-y-1">
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Welcome Back!
                        </CardTitle>

                        <CardDescription>
                            Sign in to access your News CMS dashboard.
                        </CardDescription>
                    </div>

                </CardHeader>

                <CardContent>
                    <LoginForm />
                </CardContent>
            </Card>
        </div>
    );
};

export default Login;
