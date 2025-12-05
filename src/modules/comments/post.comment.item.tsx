import { useAuth } from "@/context/auth-context";
import { supabase } from "@/supabase/client";
import type { User } from "@supabase/supabase-js";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import type { Comment } from "./comment.type";

interface CommentItemProps {
  comment: Comment & {
    children?: Comment[];
  };
  postId: number;
  depth?: number;
}

export function CommentItem({ comment, postId, depth = 0 }: CommentItemProps) {
  const { user } = useAuth();
  const [showReply, setShowReply] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const hasChildren = comment.children && comment.children.length > 0;

  return (
    <div
      className={`relative ${
        depth > 0 ? "ml-10 border-l-2 border-muted pl-6" : ""
      }`}
    >
      {/* Vertical thread line */}
      {depth > 0 && (
        <div className="absolute left-0 top-10 bottom-4 w-px bg-muted -translate-x-1/2" />
      )}

      <Card className="mb-4 border shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs font-medium bg-primary/10">
                {comment.author?.[0]?.toUpperCase() || "A"}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {comment.author || "Anonymous"}
              </p>
              <p className="text-xs text-muted-foreground">
                {new Date(comment.created_at).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>

          {/* Content */}
          <p className="text-sm text-foreground whitespace-pre-wrap mb-4">
            {comment.content}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReply((prev) => !prev)}
              className="h-8 px-2 text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1" />
              Reply
            </Button>

            {hasChildren && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCollapsed((prev) => !prev)}
                className="h-8 px-2 text-xs"
              >
                {isCollapsed ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5 mr-1" />
                    Show {comment.children?.length}{" "}
                    {comment.children!.length === 1 ? "reply" : "replies"}
                  </>
                ) : (
                  <>
                    <ChevronUp className="w-3.5 h-3.5 mr-1" />
                    Hide replies
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Reply Form */}
          {showReply && user && (
            <div className="mt-4 -mx-4 px-4 pb-4 border-t pt-4 bg-muted/20">
              <CommentForm
                postId={postId}
                parentCommentId={comment.id}
                user={user}
                onCancel={() => setShowReply(false)}
                onSuccess={() => {
                  setShowReply(false);
                  toast.success("Reply posted successfully!");
                }}
              />
            </div>
          )}
        </div>
      </Card>

      {/* Nested Replies */}
      {hasChildren && !isCollapsed && (
        <div className="mt-2">
          {comment.children!.map((child) => (
            <CommentItem
              key={child.id}
              comment={child}
              postId={postId}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Reusable Comment Form with sonner
interface CommentFormProps {
  postId: number;
  parentCommentId: number;
  user: User;
  onSuccess?: () => void;
  onCancel?: () => void;
}

async function createReply(
  content: string,
  postId: number,
  parentCommentId: number,
  userId: string,
  author: string | undefined
) {
  if (!userId || !author) throw new Error("Authentication required");

  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    content: content.trim(),
    parent_comment_id: parentCommentId,
    user_id: userId,
    author,
  });

  if (error) throw error;
}

function CommentForm({
  postId,
  parentCommentId,
  user,
  onSuccess,
  onCancel,
}: CommentFormProps) {
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (content: string) =>
      createReply(
        content,
        postId,
        parentCommentId,
        user.id,
        user.user_metadata?.user_name
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      setContent("");
      onSuccess?.();
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to post reply. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    mutation.mutate(content);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-3">
        <Avatar className="h-9 w-9 mt-1">
          <AvatarFallback className="bg-primary/10 text-primary">
            {user.user_metadata?.user_name?.[0]?.toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-3">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your reply..."
            rows={3}
            className="resize-none min-h-20"
            disabled={mutation.isPending}
            autoFocus
          />

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setContent("");
                onCancel?.();
              }}
              disabled={mutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={!content.trim() || mutation.isPending}
            >
              {mutation.isPending ? "Posting..." : "Post Reply"}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
