import { useQuery } from "@tanstack/react-query";
import type { Community } from "./communities.type";
import { supabase } from "@/supabase/client";
import { Link } from "react-router";

export async function fetchCommmunities(): Promise<Community[]> {
  const { data, error } = await supabase
    .from("communities")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data as Community[];
}

export function CommunityList() {
  const { data, isLoading, isError } = useQuery<Community[]>({
    queryKey: ["communities"],
    queryFn: fetchCommmunities,
    refetchInterval: 5000,
  });

  if (isLoading) return <div>loading...</div>;

  if (isError) return <div>error...</div>;

  if (data) {
    return (
      <div>
        {data?.map((community) => (
          <div key={community.id}>
            <Link to={`${community.id}`}>
              <p>{community.name}</p>
              <p>{community.description}</p>
            </Link>
          </div>
        ))}
      </div>
    );
  }
}
