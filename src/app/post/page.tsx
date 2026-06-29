import Link from "next/link";
import { Feed } from "@/components/Feed";

// フィード画面（土台）。
// 「検索」リンクで /search へソフトナビゲーションすると、@modal/(.)search が
// intercept してオーバーレイ表示になる。その間もこの画面はアンマウントされず、
// Feed のいいね状態は保持される。
export default function PostPage() {
  return (
    <main>
      <nav>
        <Link href="/search">検索</Link>
      </nav>
      <h1>フィード</h1>
      <Feed />
    </main>
  );
}
