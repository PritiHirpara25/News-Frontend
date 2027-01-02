import { Card, CardContent } from "@/components/ui/card";
import { formattedDate } from "@/lib/date";
import type { News } from "@/types/news";
import { ArrowRight, CalendarDays, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function NewsCard({ item }: { item: News }) {
    return (
        <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-xl border bg-white py-0 shadow-none transition hover:-translate-y-1 hover:shadow-lg">

            <div className="aspect-[16/10] overflow-hidden">
                <img
                    src={item.image?.url}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>

            <CardContent className="flex flex-1 flex-col p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {item.category.name}
                </span>

                <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug group-hover:text-primary">
                    {item.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                    {item.content}
                </p>

                <div className="mt-auto pt-4">
                    <NavLink
                        to={`/news/${item._id}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:gap-2"
                    >
                        Read more
                        <ArrowRight size={16} />
                    </NavLink>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-xs text-slate-400">
                        <NavLink to={`/author/${item.author?._id}`} className="flex items-center gap-1 hover:text-slate-600">
                            <UserRound size={14} />
                            <span>{item.author?.fullname}</span>
                        </NavLink>

                        <div className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            <span>{formattedDate(item.createdAt)}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}