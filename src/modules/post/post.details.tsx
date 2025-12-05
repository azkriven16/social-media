import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/supabase/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, AlertCircle } from "lucide-react";
import type { Post } from "./post.type";
import { PostEngagement } from "../engagement/post.engagement";
import { PostComments } from "../comments/post.comments";

async function fetchPostById(id: number): Promise<Post> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  if (!data) throw new Error("Post not found");

  return data as Post;
}

export function PostDetails() {
  const { id } = useParams<{ id: string }>();
  const {
    data: post,
    isLoading,
    isError,
    error,
  } = useQuery<Post, Error>({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(Number(id!)),
    enabled: !!id,
  });

  /* ========== Loading ========== */
  if (isLoading) {
    return (
      <div className="container max-w-4xl mx-auto py-8 px-4">
        <Skeleton className="h-10 w-32 mb-8" />

        <Card className="overflow-hidden">
          <Skeleton className="w-full h-96" />

          <CardHeader className="space-y-6">
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
            <Skeleton className="h-10 w-4/5" />
          </CardHeader>

          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
      </div>
    );
  }

  /* ========== Error ========== */
  if (isError || !post) {
    return (
      <div className="container max-w-md mx-auto py-16 px-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error loading post</AlertTitle>
          <AlertDescription>
            {error?.message || "The post could not be found."}
          </AlertDescription>
        </Alert>

        <div className="mt-6 text-center">
          <Button asChild variant="outline">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to posts
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  /* ========== Success ========== */
  return (
    <article className="container max-w-4xl mx-auto py-8 px-4">
      <Button asChild variant="ghost" className="mb-8">
        <Link to="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all posts
        </Link>
      </Button>

      <Card className="overflow-hidden shadow-xl">
        {/* Hero image */}
        <AspectRatio ratio={16 / 9} className="bg-muted">
          <img
            src={post.image_url ?? "/placeholder.svg"}
            alt={post.title}
            className="object-cover w-full h-full"
          />
        </AspectRatio>

        <CardHeader className="space-y-6">
          {/* Author + Date */}
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={post.avatar_url ?? undefined} alt="Author" />
              <AvatarFallback className="bg-muted">
                {post.title.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">Author</p>
              {post.created_at && (
                <CardDescription>
                  Published on{" "}
                  {new Date(post.created_at).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </CardDescription>
              )}
            </div>
          </div>

          <CardTitle className="text-3xl md:text-4xl font-bold">
            {post.title}
          </CardTitle>
        </CardHeader>

        <Separator />

        <CardContent className="prose prose-lg dark:prose-invert max-w-none py-8">
          {post.content ? (
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : (
            <p className="text-muted-foreground italic">
              No additional content available for this post.
            </p>
          )}
          <PostEngagement postId={id!} />
          <PostComments postId={Number(id!)} />
        </CardContent>
      </Card>
    </article>
  );
}
