import { useAuth } from "@/context/auth-context"

export default function Dashboard() {

    const { user } = useAuth();

    return (
        <div>
            <p className="text-2xl">Hello, {user.fullname}</p>
        </div>
    )
}