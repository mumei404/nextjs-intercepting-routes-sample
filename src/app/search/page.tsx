import { SearchView } from "@/components/SearchView";

// /search の「実ページ」。
// 直リンクやリロード（ハードナビ）ではここが表示される。
// /post からのソフトナビでは @modal/(.)search が intercept するため、
// こちらではなくオーバーレイ版が出る。
export default function SearchPage() {
  return <SearchView intercepted={false} />;
}
