import Link from "next/link";
import { SearchResults } from "@/components/SearchResults";

// /search/results の「実ページ」（直リンク/リロード用）。
// Next.js では searchParams は Promise なので await して取り出す。
export default async function SearchResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <main>
      <SearchResults q={q} />
      <Link href="/search">戻る</Link>
    </main>
  );
}
