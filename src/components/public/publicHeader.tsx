
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

import Logo from "../logo";
import type { Settings } from "@/types/settings";

interface PublicHeaderProps {
    onMenuClick: () => void;
    settings?: Settings;
}

const PublicHeader = ({ onMenuClick, settings }: PublicHeaderProps) => {
    return (
        <header className="sticky top-0 z-50 shrink-0 border-b bg-background">
            <div className="mx-auto flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6 md:justify-center">

                {/* Logo */}
                {settings?.website_logo?.url ? (
                    <Link to="/" className="flex items-center">
                        <img
                            src={settings.website_logo.url}
                            alt={settings.website_title || "logo"}
                            className="h-10 w-auto object-contain"
                        />
                    </Link>
                ) : (
                    <Logo to="/" />
                )}

                {/* Mobile Actions */}
                <div className="flex items-center gap-1 md:hidden">
                    {/* Menu Toggle */}
                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent"
                        aria-label="Open navigation menu"
                    >
                        <Menu size={23} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default PublicHeader;
