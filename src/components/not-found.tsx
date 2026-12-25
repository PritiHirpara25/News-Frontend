import {
    Empty,
    EmptyHeader,
    EmptyTitle,
    EmptyDescription,
    EmptyContent,
} from "@/components/ui/empty";

import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen items-center justify-center">
            <Empty>
                <EmptyHeader>
                    <h1 className="text-8xl font-bold text-primary">404</h1>

                    <EmptyTitle>Page Not Found</EmptyTitle>

                    <EmptyDescription>
                        Sorry, the page you are looking for doesn't exist
                        or has been moved.
                    </EmptyDescription>
                </EmptyHeader>

                <EmptyContent>
                    <Button onClick={() => navigate("/")}>
                        <Home className="mr-2 h-4 w-4" />
                        Back to Home
                    </Button>
                </EmptyContent>
            </Empty>
        </div>
    );
};

export default NotFound;