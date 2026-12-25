import { Link } from "react-router-dom";

interface LogoProps {
    to: string;
}

const Logo = ({ to }: LogoProps) => {
    return (
        <Link to={to} className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                N
            </div>

            <span className="text-xl font-bold tracking-tight text-gray-900">
                News<span className="text-primary">CMS</span>
            </span>
        </Link>
    );
};

export default Logo;