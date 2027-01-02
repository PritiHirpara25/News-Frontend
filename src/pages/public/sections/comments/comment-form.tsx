import { addComment } from "@/api/public/comment";
import { toast } from "@/components/toaster";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AddCommentPayload } from "@/types/comment";
import { Loader2, MessageSquare, Send } from "lucide-react";
import React, { useState } from "react";
import { useParams } from "react-router-dom";

const initialFormState: AddCommentPayload = {
    name: "",
    email: "",
    content: "",
    status: "pending"
}

export default function CommentForm() {

    const [data, setData] = useState<AddCommentPayload>(initialFormState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { id } = useParams();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await addComment(id, data);
            setData(initialFormState)
            toast.add({ title: "Comment sent successfully", type: "success" });
        } catch (err) {
            setError(err.message)
            toast.add({ title: `${err.message}`, type: "error" })
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    return (
        <Card className="mt-10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                    <MessageSquare size={18} />
                    Leave a Comment
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="comment-name">Name</Label>
                            <Input
                                id="comment-name"
                                name="name"
                                type="text"
                                value={data.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                disabled={loading}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="comment-email">Email</Label>
                            <Input
                                id="comment-email"
                                name="email"
                                type="email"
                                value={data.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                disabled={loading}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="comment-content">Comment</Label>
                        <Textarea
                            id="comment-content"
                            name="content"
                            value={data.content}
                            onChange={handleChange}
                            placeholder="Write your comment here..."
                            rows={4}
                            disabled={loading}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-destructive">{error}</p>
                    )}

                    <Button type="submit" disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 size={16} className="mr-2 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Send size={16} className="mr-2" />
                                Post Comment
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
