import SearchScreen from "@/components/SearchScreen";

// /search の実ページ。直リンクやリロード（ハードナビ）ではこちらが表示される。
// intercept されたオーバーレイではなく、独立したフルページ。
export default function SearchPage() {
  return <SearchScreen intercepted={false} />;
}
