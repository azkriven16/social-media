import { Link } from "react-router";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageCircle, ThumbsUp } from "lucide-react";
import type { Post } from "./post.type";

export function PostItem({
  id,
  title,
  image_url,
  avatar_url,
  like_count,
  comment_count,
  created_at,
}: Post) {
  const formattedDate = new Date(created_at).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <Link to={`/post/${id}`}>
        <AspectRatio ratio={16 / 9}>
          <img
            src={image_url ?? "/placeholder.svg"}
            alt={title}
            className="object-cover w-full h-full transition-transform hover:scale-105"
          />
        </AspectRatio>
      </Link>

      <CardHeader className="pb-3">
        <CardTitle className="line-clamp-2 text-lg">{title}</CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Author + Date */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={avatar_url ?? undefined} />
            <AvatarFallback>{title.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Author</span>
            <span className="text-xs text-muted-foreground">
              {formattedDate}
            </span>
          </div>
        </div>

        {/* Likes & Comments */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-1.5">
            <ThumbsUp className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-foreground">{like_count}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-foreground">{comment_count}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function PostItemSkeleton() {
  return (
    <Card className="overflow-hidden">
      <AspectRatio ratio={16 / 9}>
        <Skeleton className="w-full h-full" />
      </AspectRatio>

      <CardHeader className="pb-3">
        <Skeleton className="h-6 w-4/5" />
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center gap-3 mb-4">
          <Skeleton className="h-9 w-9 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-12" />
        </div>
      </CardContent>
    </Card>
  );
}
