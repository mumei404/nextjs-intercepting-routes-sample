import { searchAll } from "@/lib/data";

// 検索結果の本体（プレゼンテーション）。q は文字列で受け取る。
// 結果はモックのアカウント / タグを横断的に絞り込んで表示する。
export default function SearchResults({ q }: { q: string }) {
  const results = searchAll(q);

  return (
    <div>
      <p className="px-4 py-3 text-sm text-zinc-500">
        「<span className="font-semibold text-zinc-900">{q}</span>」の結果 ・{" "}
        {results.length}件
      </p>

      {results.length === 0 ? (
        <p className="px-4 py-12 text-center text-sm text-zinc-400">
          一致する結果がありませんでした
        </p>
      ) : (
        <ul className="px-2">
          {results.map((r) => (
            <li
              key={
                r.kind + (r.kind === "account" ? r.item.username : r.item.name)
              }
              className="flex items-center gap-3 rounded-lg px-2 py-2.5"
            >
              {r.kind === "account" ? (
                <>
                  <span
                    className="h-12 w-12 rounded-full"
                    style={{ background: r.item.avatar }}
                  />
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold">
                      {r.item.username}
                    </span>
                    <span className="block text-xs text-zinc-500">
                      {r.item.name} ・ フォロワー {r.item.followers}
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-zinc-100 text-xl font-bold text-zinc-600">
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
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
