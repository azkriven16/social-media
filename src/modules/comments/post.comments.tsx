import { useAuth } from "@/context/auth-context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { Comment, NewComment } from "./comment.type";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/supabase/client";
import { CommentItem } from "./post.comment.item";

async function fetchComments(postId: number): Promise<Comment[]> {
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return data as Comment[];
}

export function PostComments({ postId }: { postId: number }) {
  const { user } = useAuth();

  const {
    data: comments,
    isPending,
    isError,
  } = useQuery<Comment[]>({
    queryKey: ["comments", postId],
    queryFn: () => fetchComments(postId),
    refetchInterval: 5000,
  });

  if (isPending) return <div>loading...</div>;

  if (isError) return <div>Error</div>;

  // map comments -> organize replies -> return tree
  const buildCommentTree = (
    flatComments: Comment[]
  ): (Comment & { children?: Comment[] })[] => {
    const map = new Map<number, Comment & { children?: Comment[] }>();
    const roots: (Comment & { children?: Comment[] })[] = [];

    flatComments.forEach((comment) => {
      map.set(comment.id, { ...comment, children: [] });
    });

    flatComments.forEach((comment) => {
      if (comment.parent_comment_id) {
        const parent = map.get(comment.parent_comment_id);
        if (parent) {
          parent.children!.push(map.get(comment.id)!);
        }
      } else {
        roots.push(map.get(comment.id)!);
      }
    });

    return roots;
  };

  const commentTree = comments ? buildCommentTree(comments) : [];

  return (
    <div>
      <h3>Comments</h3>
      {user ? (
        <CommentForm postId={postId} user={user} />
      ) : (
        <p>You must be logged in to post a comment. </p>
      )}

      <div>
        {commentTree.map((comment, key) => (
          <CommentItem key={key} comment={comment} postId={postId} />
        ))}
      </div>
    </div>
  );
}

async function createComment(
  newComment: NewComment,
  postId: number,
  userId: string,
  author: string
) {
  if (!userId || !author) throw new Error("You must be logged in to comment.");

  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    content: newComment.content,
    parent_comment_id: newComment.parent_comment_id || null,
    user_id: userId,
    author: author,
  });

  if (error) throw new Error(error.message);
}

interface CommentFormProps {
  postId: number;
  user: User;
}

function CommentForm({ postId, user }: CommentFormProps) {
  const queryClient = useQueryClient();
  const [text, setText] = useState<string>("");

  const { mutate, isPending, isError } = useMutation({
    mutationFn: (newComment: NewComment) =>
      createComment(newComment, postId, user.id, user.user_metadata.user_name),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["comments", postId] }),
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log(text, postId, user.id, user.user_metadata.user_name);
    if (!text) return;
    mutate({ content: text, parent_comment_id: null });
    setText("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={text}
        rows={3}
        placeholder="Write a comment..."
        onChange={(e) => setText(e.target.value)}
      />
      <button disabled={!text}>
        {isPending ? "Posting..." : "Post Comment"}
      </button>
      {isError && <p>Error posting comment.</p>}
    </form>
  );
}
