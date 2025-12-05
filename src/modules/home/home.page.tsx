import { PostList } from "../post/post.list";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function Home() {
  return (
    <section className="container max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Recent Posts
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Explore the latest updates and stories.
          </p>
        </div>

        {/* Optional: View all button (useful if you ever add pagination) */}
        <Button asChild size="lg" className="hidden sm:flex">
          <Link to="/posts">
            View all posts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Post grid */}
      <PostList />

      {/* Mobile "View all" fallback (shown if you have many posts) */}
      <div className="mt-10 text-center sm:hidden">
        <Button asChild size="lg">
          <Link to="/posts">
            View all posts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
