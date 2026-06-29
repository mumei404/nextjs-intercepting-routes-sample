import Header from "@/components/Header";
import PostFeed from "@/components/PostFeed";

// 土台となるフィード画面。検索オーバーレイを開いてもこの画面はアンマウントされず、
// PostCard のいいね state やスクロール位置が保持される。
export default function PostPage() {
  return (
    <div className="h-full overflow-y-auto">
      <Header />
      <PostFeed />
    </div>
  );
}
