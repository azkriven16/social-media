import { useQuery } from "@tanstack/react-query";
import type { Post, PostWithCommunity } from "../post/post.type";
import { useParams } from "react-router";
import { supabase } from "@/supabase/client";
import { PostItem } from "../post/post.item";

async function fetchCommmunityPosts(id: number): Promise<PostWithCommunity[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*, communities(name)")
    .eq("community_id", id);

  if (error) throw new Error(error.message);

  return data as PostWithCommunity[];
}

export function CommunityPosts() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useQuery<PostWithCommunity[]>({
    queryKey: ["communityPosts", id],
    queryFn: () => fetchCommmunityPosts(Number(id)),
    refetchInterval: 5000,
  });

  if (isLoading) return <div>loading...</div>;
  if (isError) return <div>error...</div>;
  console.log(data);
  return (
    <div>
      <h2>{data && data[0].communities.name} Community Posts</h2>
      <div>
        {data && data.length > 0 ? (
          data?.map((post, key) => <PostItem {...post} key={key} />)
        ) : (
          <p>No posts on this community yet.</p>
        )}
      </div>
    </div>
  );
}
