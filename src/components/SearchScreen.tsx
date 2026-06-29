"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { accounts, recentSearches, searchAll } from "@/lib/data";
import { SearchIcon } from "./Header";

// 検索モードのオーバーレイ画面。下からスライドアップして表示される。
// - intercepted=true: @modal/(.)search の layout 内で描画（オーバーレイ）。Cancel は router.back()。
// - intercepted=false: /search の実ページ（直リンク/リロード）。Cancel は /post へ push。
// 入力 state はこのコンポーネントが保持する。layout 内に置かれるため /search ↔
// /search/results の遷移をまたいで入力テキストが保持される。
export default function SearchScreen({
  intercepted,
}: {
  intercepted: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // 検索モードに入ったら即入力できるようフォーカスする。
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const trimmed = query.trim();
  const liveResults = searchAll(trimmed);

  const submit = (q: string) => {
    const value = q.trim();
    if (!value) return;
    router.push(`/search/results?q=${encodeURIComponent(value)}`);
  };

  const cancel = () => {
    if (intercepted) {
      router.back();
    } else {
      router.push("/post");
    }
  };

  return (
    <div className="animate-slide-up absolute inset-0 z-20 flex flex-col bg-white">
      {/* 上部：検索入力バー + キャンセル */}
      <div className="flex items-center gap-2 border-b border-zinc-200 px-3 py-3">
        <form
          className="flex h-9 flex-1 items-center gap-2 rounded-lg bg-zinc-100 px-3"
          onSubmit={(e) => {
            e.preventDefault();
            submit(query);
          }}
        >
          <SearchIcon className="h-4 w-4 text-zinc-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="検索"
            className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-500"
          />
        </form>
        <button
          type="button"
          onClick={cancel}
          className="px-1 text-sm font-medium text-zinc-700"
        >
          キャンセル
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {trimmed === "" ? (
          // 入力なし：最近の検索 + おすすめアカウント
          <>
            <section className="px-4 pt-4">
              <h2 className="pb-2 text-sm font-semibold text-zinc-500">
                最近の検索
              </h2>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => submit(term)}
                    className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm hover:bg-zinc-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </section>
            <section className="px-4 pt-6">
              <h2 className="pb-1 text-sm font-semibold text-zinc-500">
                おすすめ
              </h2>
              <ul>
                {accounts.map((a) => (
                  <li key={a.username}>
                    <button
                      type="button"
                      onClick={() => submit(a.username)}
                      className="flex w-full items-center gap-3 py-2 text-left"
                    >
                      <span
                        className="h-11 w-11 rounded-full"
                        style={{ background: a.avatar }}
                      />
                      <span className="leading-tight">
                        <span className="block text-sm font-semibold">
                          {a.username}
                        </span>
                        <span className="block text-xs text-zinc-500">
                          {a.name} ・ フォロワー {a.followers}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          // 入力あり：ライブ候補。タップで結果画面へ（スタックが積まれる）。
          <ul className="px-2 pt-2">
            <li>
              <button
                type="button"
                onClick={() => submit(trimmed)}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-zinc-50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-zinc-100">
                  <SearchIcon className="h-5 w-5 text-zinc-500" />
                </span>
                <span className="text-sm">
                  「<span className="font-semibold">{trimmed}</span>」を検索
                </span>
              </button>
            </li>
            {liveResults.map((r) => (
              <li
                key={
                  r.kind +
                  (r.kind === "account" ? r.item.username : r.item.name)
                }
              >
                <button
                  type="button"
                  onClick={() =>
                    submit(
                      r.kind === "account"
                        ? r.item.username
                        : `#${r.item.name}`,
                    )
                  }
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-zinc-50"
                >
                  {r.kind === "account" ? (
                    <>
                      <span
                        className="h-11 w-11 rounded-full"
                        style={{ background: r.item.avatar }}
                      />
                      <span className="leading-tight">
                        <span className="block text-sm font-semibold">
                          {r.item.username}
                        </span>
                        <span className="block text-xs text-zinc-500">
                          {r.item.name}
                        </span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-zinc-100 text-lg font-bold text-zinc-600">
                        #
                      </span>
                      <span className="leading-tight">
                        <span className="block text-sm font-semibold">
                          #{r.item.name}
                        </span>
                        <span className="block text-xs text-zinc-500">
                          {r.item.posts}
                        </span>
                      </span>
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* /search の実ページからも結果画面へ直接行けるよう補助リンク（任意） */}
        <div className="px-4 pb-6 pt-4">
          <Link
            href="/search/results?q=cafe"
            className="text-xs text-zinc-400 underline"
          >
            例: #cafe の結果を見る
          </Link>
        </div>
      </div>
    </div>
  );
}
