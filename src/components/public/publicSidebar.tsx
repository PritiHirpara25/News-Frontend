
import {
    BriefcaseBusiness,
    Clapperboard,
    Cpu,
    Globe,
    Heart,
    Home,
    Trophy,
    X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface PublicSidebarProps {
    onClose?: () => void;
}

const categories = [
    { name: "Business", slug: "business", icon: BriefcaseBusiness },
    { name: "Technology", slug: "technology", icon: Cpu },
    { name: "Sports", slug: "sports", icon: Trophy },
    { name: "Entertainment", slug: "entertainment", icon: Clapperboard },
    { name: "Politics", slug: "politics", icon: Globe },
    { name: "Lifestyle", slug: "lifestyle", icon: Heart },
];

const PublicSidebar = ({ onClose }: PublicSidebarProps) => {
    
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
            isActive
                ? "bg-primary/10 font-semibold text-primary"
                : "font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
        }`;

    return (
        <aside className="flex h-full w-64 shrink-0 flex-col border-r bg-background">

            {/* Mobile Sidebar Header */}
            <div className="flex items-center justify-between border-b p-4 md:hidden">
                <span className="text-sm font-bold">Navigation</span>

                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent"
                    aria-label="Close navigation"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">

                {/* Main Menu */}
                <div className="mb-7">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Menu
                    </p>

                    <NavLink
                        to="/"
                        end
                        onClick={onClose}
                        className={navLinkClass}
                    >
                        <Home size={19} />
                        Home
                    </NavLink>
                </div>

                {/* Categories */}
                <div>
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Categories
                    </p>

                    <nav className="space-y-1">
                        {categories.map((category) => {
                            const Icon = category.icon;

                            return (
                                <NavLink
                                    key={category.slug}
                                    to={`/category/${category.slug}`}
                                    onClick={onClose}
                                    className={navLinkClass}
                                >
                                    <Icon size={19} />
                                    {category.name}
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>

                {/* Information Card */}
                <div className="mt-8 rounded-2xl border border-primary/10 bg-primary/5 p-4">
                    <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Globe size={19} />
                    </div>

                    <p className="text-sm font-semibold text-foreground">
                        Stay Informed!
                    </p>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        Get the latest updates and breaking news from around the world.
                    </p>
                </div>
            </div>

            {/* Sidebar Footer */}
            <div className="border-t p-4">
                <p className="text-center text-xs text-muted-foreground">
                    © 2026 News CMS. All rights reserved.
                </p>
            </div>
        </aside>
    );
};

export default PublicSidebar;
