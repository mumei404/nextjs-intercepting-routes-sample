import Link from "next/link";
import SearchResults from "@/components/SearchResults";

// /search/results の実ページ（ハードナビ/共有URL用）。
// Next.js 15+ では searchParams は Promise なので await して取り出す。
export default async function SearchResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <div className="flex h-full flex-col bg-white">
      <header className="flex items-center gap-3 border-b border-zinc-200 px-2 py-3">
        <Link
          href="/search"
          aria-label="検索に戻る"
          className="grid h-9 w-9 place-items-center rounded-full hover:bg-zinc-100"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>
        <h1 className="text-base font-semibold">検索結果</h1>
      </header>
      <div className="flex-1 overflow-y-auto">
        <SearchResults q={q} />
      </div>
    </div>
  );
}
