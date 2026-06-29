## ファイル構成

```
src/app/
  layout.tsx                       ルートレイアウト。children と modal スロットを同時描画
  default.tsx                      children スロットのフォールバック（null）
  page.tsx                         /post へリダイレクト
  post/page.tsx                    フィード（土台の画面）。検索リンクを持つ
  search/page.tsx                  /search の「実ページ」（直リンク/リロード時）
  search/results/page.tsx          /search/results の「実ページ」
  @modal/                          ← パラレルルート（名前付きスロット）
    default.tsx                    どこにもマッチしない時のフォールバック（null）
    (.)search/layout.tsx           intercept 版の検索画面。SearchView を常時マウント
    (.)search/page.tsx             /search だけのときは null
    (.)search/results/page.tsx     /search/results を intercept した結果画面
```
