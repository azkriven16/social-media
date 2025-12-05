import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { supabase } from "@/supabase/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Engagement } from "./engagement.type";

async function vote(voteValue: number, postId: string, userId: string) {
  const { data: existingVote } = await supabase
    .from("votes")
    .select("id, vote")
    .eq("post_id", postId)
    .eq("user_id", userId)
    .maybeSingle();

  if (existingVote) {
    if (existingVote.vote === voteValue) {
      await supabase.from("votes").delete().eq("id", existingVote.id);
    } else {
      await supabase
        .from("votes")
        .update({ vote: voteValue })
        .eq("id", existingVote.id);
    }
  } else {
    await supabase.from("votes").insert({
      post_id: postId,
      user_id: userId,
      vote: voteValue,
    });
  }
}

async function fetchVotes(postId: string): Promise<Engagement[]> {
  const { data, error } = await supabase
    .from("votes")
    .select("*")
    .eq("post_id", postId);

  if (error) throw error;
  return data ?? [];
}

export function PostEngagement({ postId }: { postId: string }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: votes = [], isLoading } = useQuery<Engagement[]>({
    queryKey: ["votes", postId],
    queryFn: () => fetchVotes(postId),
    refetchInterval: 5000,
  });

  const mutation = useMutation({
    mutationFn: (voteValue: number) => {
      if (!user) throw new Error("You must be logged in to vote!");
      return vote(voteValue, postId, user.id);
    },

    // Optimistic update
    onMutate: async (voteValue: number) => {
      await queryClient.cancelQueries({ queryKey: ["votes", postId] });

      const previousVotes =
        queryClient.getQueryData<Engagement[]>(["votes", postId]) ?? [];
      const userVote = previousVotes.find((v) => v.user_id === user?.id);

      let newVotes: Engagement[];
      if (userVote) {
        if (userVote.vote === voteValue) {
          // Remove vote
          newVotes = previousVotes.filter((v) => v.id !== userVote.id);
        } else {
          // Flip vote
          newVotes = previousVotes.map((v) =>
            v.id === userVote.id ? { ...v, vote: voteValue } : v
          );
        }
      } else {
        // New vote
        newVotes = [
          ...previousVotes,
          {
            id: `temp-${Date.now()}` as any,
            post_id: postId,
            user_id: user!.id,
            vote: voteValue,
            created_at: new Date().toISOString(),
          } as unknown as Engagement,
        ];
      }

      queryClient.setQueryData(["votes", postId], newVotes);
      return { previousVotes };
    },

    onError: (err, _, context) => {
      console.log(err);
      queryClient.setQueryData(["votes", postId], context?.previousVotes);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["votes", postId] });
    },
  });

  const upvotes = votes.filter((v) => v.vote === 1).length;
  const downvotes = votes.filter((v) => v.vote === -1).length;
  const userVote = user ? votes.find((v) => v.user_id === user.id)?.vote : null;

  if (isLoading) {
    return (
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" disabled>
          <ThumbsUpIcon className="mr-2 h-4 w-4" /> —
        </Button>
        <Button variant="ghost" size="sm" disabled>
          <ThumbsDownIcon className="mr-2 h-4 w-4" /> —
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {/* Upvote Button */}
      <Button
        variant={"ghost"}
        size="sm"
        onClick={() => mutation.mutate(1)}
        disabled={mutation.isPending}
      >
        <ThumbsUpIcon
          className={cn(
            "mr-2 h-4 w-4 transition-all",
            userVote === 1 ? "fill-foreground" : "fill-none"
          )}
        />
        {upvotes}
      </Button>

      {/* Downvote Button */}
      <Button
        variant={"ghost"}
        size="sm"
        onClick={() => mutation.mutate(-1)}
        disabled={mutation.isPending}
      >
        <ThumbsDownIcon
          className={cn(
            "mr-2 h-4 w-4 transition-all",
            userVote === -1 ? "fill-foreground" : "fill-none"
          )}
        />
        {downvotes}
      </Button>
    </div>
  );
}
