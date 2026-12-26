import { Settings } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import SettingsForm from "./sections/setting-form";

const Setting = () => {
    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold">Settings</h1>
                <p className="text-sm text-muted-foreground">
                    Manage your website title, logo, and footer information.
                </p>
            </div>

            {/* Settings Form Card */}
            <Card className="max-w-3xl rounded-2xl border shadow-sm [--card-spacing:--spacing(6)]">
                <CardHeader className="border-b">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Settings size={20} />
                        </div>

                        <div>
                            <CardTitle className="text-lg font-semibold">
                                Website Settings
                            </CardTitle>

                            <CardDescription>
                                Update general site branding and footer details.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <SettingsForm />
                </CardContent>
            </Card>

        </div>
    );
};

export default Setting;
