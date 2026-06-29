import { BackButton } from "@/components/BackButton";
import { Overlay } from "@/components/Overlay";
import { SearchResults } from "@/components/SearchResults";

// intercept 版の検索結果画面。
// /search/results も同様に modal スロット内で intercept される。
// searchParams は Promise なので await する。
// 戻るボタン（router.back()）で一つ前の画面に戻る。
export default async function InterceptedSearchResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <Overlay>
      <main>
        <SearchResults q={q} />
        <BackButton />
      </main>
    </Overlay>
  );
}
