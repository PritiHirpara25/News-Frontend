import { getDashboardData } from "@/api/admin/dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import type { DashboardData } from "@/types/dashboard";
import { FileText, Folder, Loader2, Users } from "lucide-react";
import { useEffect, useState } from "react";

export default function Dashboard() {

    const { user } = useAuth();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<DashboardData | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getDashboardData();
                setData(res);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Failed to fetch dashboard data"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const isAdmin = user?.role === "admin";

    const stats = [
        {
            title: "Total Articles",
            count: data?.articleCount ?? 0,
            icon: FileText,
            iconClass: "bg-blue-50 text-blue-600",
        },
        {
            title: "Total Categories",
            count: data?.categoryCount ?? 0,
            icon: Folder,
            iconClass: "bg-amber-50 text-amber-600",
        },
        ...isAdmin ? [{
            title: "Total Users",
            count: data?.userCount ?? 0,
            icon: Users,
            iconClass: "bg-emerald-50 text-emerald-600",
        }] : [],
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Hello, {user?.fullname}</h1>
                <p className="text-sm text-muted-foreground">
                    Overview of your News CMS counts.
                </p>
            </div>

            {loading ? (
                <Card>
                    <CardContent className="flex items-center justify-center gap-2 py-12">
                        <Loader2 size={18} className="animate-spin" />
                        Loading counts...
                    </CardContent>
                </Card>
            ) : error ? (
                <Card>
                    <CardContent className="py-12 text-center">
                        <p className="text-sm text-destructive">{error}</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <Card key={stat.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">
                                        {stat.title}
                                    </CardTitle>
                                    <div
                                        className={`flex size-9 items-center justify-center rounded-lg ${stat.iconClass}`}
                                    >
                                        <Icon size={18} />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold tracking-tight">
                                        {stat.count}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}