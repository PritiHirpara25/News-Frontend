
import { Link } from "react-router-dom";
import { Search, Menu, UserCircle } from "lucide-react";
import Logo from "../logo";
import { Input } from "../ui/input";

const PublicHeader = () => {
    return (
        <header className="sticky top-0 z-50 shrink-0 border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-20 items-center justify-between px-5">

                {/* Logo */}
                <Logo to="/" />

                {/* Search */}
                <div className="mx-8 hidden max-w-md flex-1 md:block">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />

                        <Input
                            placeholder="Search News..."
                            className="h-11 rounded-xl bg-gray-50 pl-10"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
                        className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                    >
                        <UserCircle size={18} />
                        Login
                    </Link>

                    <button className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden">
                        <Menu size={23} />
                    </button>
                </div>

            </div>
        </header>
    );
};

export default PublicHeader;
