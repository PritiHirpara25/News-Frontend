import { formattedDate } from "@/lib/date";
import type { News } from "@/types/news";
import { CalendarDays, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function RecentNewsCard({ item }: { item: News }) {
    return (
        <article className="flex gap-3 py-4">

            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                <img
                    src={item.image?.url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center">

                <span className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                    {item.category?.name}
                </span>

                <NavLink to={`/news/${item._id}`} className="line-clamp-3 text-sm font-bold leading-snug text-slate-800 hover:text-primary">
                    {item.title}
                </NavLink>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">

                    <NavLink to={`/author/${item.author?._id}`} className="flex items-center gap-1">
                        <UserRound size={12} />
                        <span>{item.author?.fullname}</span>
                    </NavLink>

                    <div className="flex items-center gap-1">
                        <CalendarDays size={12} />
                        <span>{formattedDate(item.createdAt)}</span>
                    </div>

                </div>
            </div>
        </article>
    );
}