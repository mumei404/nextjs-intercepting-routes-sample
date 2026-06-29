import { posts } from "@/lib/data";
import PostCard from "./PostCard";

export default function PostFeed() {
  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
