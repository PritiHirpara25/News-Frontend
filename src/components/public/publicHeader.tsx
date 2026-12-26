
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";

import Logo from "../logo";
import { Input } from "../ui/input";

interface PublicHeaderProps {
    onMenuClick: () => void;
}

const PublicHeader = ({ onMenuClick }: PublicHeaderProps) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 shrink-0 border-b bg-background">
            <div className="mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6">

                {/* Logo */}
                <Logo to="/" />

                {/* Desktop Search */}
                <div className="relative mx-8 hidden max-w-lg flex-1 md:block">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        placeholder="Search news..."
                        className="h-10 rounded-xl bg-muted/50 pl-10"
                    />
                </div>

                {/* Mobile Actions */}
                <div className="flex items-center gap-1 md:hidden">

                    {/* Search Toggle */}
                    <button
                        type="button"
                        onClick={() => setIsSearchOpen((prev) => !prev)}
                        className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent"
                        aria-label="Toggle search"
                    >
                        {isSearchOpen ? (
                            <X size={21} />
                        ) : (
                            <Search size={21} />
                        )}
                    </button>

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

            {/* Mobile Search */}
            {isSearchOpen && (
                <div className="border-t px-4 py-3 md:hidden">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            placeholder="Search news..."
                            autoFocus
                            className="h-11 rounded-xl bg-muted/50 pl-10"
                        />
                    </div>
                </div>
            )}
        </header>
    );
};

export default PublicHeader;
