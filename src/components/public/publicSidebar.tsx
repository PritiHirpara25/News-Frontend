
import {
    BriefcaseBusiness,
    Clapperboard,
    Cpu,
    Globe,
    Heart,
    Home,
    Trophy
} from "lucide-react";
import { NavLink } from "react-router-dom";

const categories = [
    { name: "Business", slug: "business", icon: BriefcaseBusiness },
    { name: "Technology", slug: "technology", icon: Cpu },
    { name: "Sports", slug: "sports", icon: Trophy },
    { name: "Entertainment", slug: "entertainment", icon: Clapperboard },
    { name: "Politics", slug: "politics", icon: Globe },
    { name: "Lifestyle", slug: "lifestyle", icon: Heart },
];

const PublicSidebar = () => {
    return (
        <aside className="h-full w-64 shrink-0 border-r border-gray-200 bg-white p-5">
            
            <div className="mb-6">
                <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                    Menu
                </p>

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive
                            ? "bg-primary/10 text-primary"
                            : "text-gray-600 hover:bg-gray-50"
                        }`
                    }
                >
                    <Home size={19} />
                    Home
                </NavLink>
            </div>

            <div>
                <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                    Categories
                </p>

                <nav className="space-y-1">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <NavLink
                                key={category.slug}
                                to={`/category/${category.slug}`}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                                    }`
                                }
                            >
                                <Icon size={18} />
                                {category.name}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-10 rounded-2xl bg-primary/10 p-4">
                <p className="text-sm font-bold text-gray-800">
                    Stay Informed!
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                    Get the latest updates and breaking news from around the world.
                </p>
            </div>

        </aside>
    );
};

export default PublicSidebar;
