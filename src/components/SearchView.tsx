"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// 検索画面。intercept 版（オーバーレイ）と標準ルート版（/search 実ページ）で共有する。
// - intercepted=true : @modal/(.)search で描画された intercept 版。キャンセルは router.back()。
// - intercepted=false: /search の実ページ（直リンク/リロード時）。キャンセルは /post へ。
// 画面に intercepted の値を出しているので、どちらが描画されたか読者が確認できる。
const RECENT = ["猫", "山"];

export function SearchView({ intercepted }: { intercepted: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search/results?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const cancel = () => {
    if (intercepted) {
      router.back();
    } else {
      router.push("/post");
    }
  };

  return (
    <section>
      <h1>検索 {intercepted ? "(intercepted)" : "(standalone)"}</h1>
      <form onSubmit={submit}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="検索ワード"
        />
        <button type="submit">検索</button>
      </form>
      <button type="button" onClick={cancel}>
        キャンセル
      </button>
      <p>最近の検索:</p>
      <ul>
        {RECENT.map((term) => (
          <li key={term}>
            <button
              type="button"
              onClick={() => router.push(`/search/results?q=${term}`)}
            >
              {term}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
