import SearchScreen from "@/components/SearchScreen";

// /search を intercept したときの検索画面シェル。
// この layout は /search ↔ /search/results の遷移をまたいでマウントされ続けるため、
// SearchScreen の入力 state が保持される。children（= 結果画面）はこの上に
// 絶対配置で重なり、スタックを形成する。
export default function InterceptedSearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SearchScreen intercepted={true} />
      {children}
    </>
  );
}
