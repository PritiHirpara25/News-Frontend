import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function AdminErrorPage() {
    
    const error = useRouteError();
    const navigate = useNavigate();

    let message = "Something went wrong. Please try again.";

    if (isRouteErrorResponse(error)) {
        message = error.statusText || message;
    } else if (error instanceof Error) {
        message = error.message;
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            <Card className="w-full max-w-lg border-border/60 shadow-lg">
                <CardHeader className="flex flex-col items-center gap-4 pt-8 text-center">
                    <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
                        <AlertTriangle className="size-8 text-destructive" />
                    </div>

                    <div className="space-y-2">
                        <CardTitle className="text-2xl font-bold">
                            Admin Panel Error
                        </CardTitle>

                        <CardDescription className="text-sm leading-relaxed">
                            {message}
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="flex justify-center gap-3 pb-8 pt-4">
                    <Button variant="outline" onClick={() => navigate("/admin/dashboard")}>
                        Dashboard
                    </Button>

                    <Button onClick={() => window.location.reload()}>
                        Try Again
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}