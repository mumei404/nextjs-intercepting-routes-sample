import { Overlay } from "@/components/Overlay";
import { SearchView } from "@/components/SearchView";

// intercept 版の検索画面のレイアウト。
//
// フォルダ名の (.) が intercepting routes のマーカーで「同じ階層の /search を
// 横取りする」という意味。@modal はスロット（セグメントに数えない）なので、
// /post と /search は同じ階層とみなされ (.) でマッチする。
//
// ここがポイント：SearchView をこの layout に置くことで、/search から
// /search/results へ遷移しても layout はアンマウントされず、SearchView の
// 入力 state（検索ワード）が保持される。結果画面は {children} としてこの上に
// スタックされる。
export default function InterceptedSearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Overlay>
        <SearchView intercepted={true} />
      </Overlay>
      {children}
    </>
  );
}
