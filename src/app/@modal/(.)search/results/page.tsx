import SearchResults from "@/components/SearchResults";
import StackScreen from "@/components/StackScreen";

// 検索画面の上にスタックされる結果画面（intercept 版）。
// searchParams は Promise なので await する。StackScreen が右からスライドインし、
// 戻るボタン（router.back()）で一つ下＝検索画面に戻る。
export default async function InterceptedResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  return (
    <StackScreen title="検索結果">
      <SearchResults q={q} />
    </StackScreen>
  );
}
