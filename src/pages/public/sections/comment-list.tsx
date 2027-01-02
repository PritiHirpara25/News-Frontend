import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formattedDate } from "@/lib/date";
import type { Comments } from "@/types/comment";
import { CalendarDays, MessageSquare, UserRound } from "lucide-react";

export default function CommentList({ comments }: { comments: Comments[] }) {
    
    return (
        <>
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                        <MessageSquare size={20} />
                        Comments
                    </CardTitle>
                </CardHeader>
                {comments.map((comment) => {
                    return (
                        <CardContent className="space-y-4" key={comment._id}>
                            {/* Comment Item */}
                            <div className="rounded-lg border p-4">
                                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2 font-medium text-foreground">
                                        <UserRound size={16} />
                                        <span>{comment.name}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-xs">
                                        <CalendarDays size={14} />
                                        <span>{formattedDate(comment.createdAt)}</span>
                                    </div>
                                </div>
                                <p className="text-sm leading-relaxed text-foreground">
                                    {comment.content}
                                </p>
                            </div>
                        </CardContent>
                    )
                })}
            </Card>
        </>
    );
}
