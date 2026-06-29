import Link from "next/link";

// フィード上部のヘッダ。検索ボックスは見た目だけの「箱」で、実体は /search への
// リンク。タップするとソフトナビ → @modal/(.)search が intercept してオーバーレイ表示。
export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="flex items-center justify-between px-4 pb-2 pt-3">
        <span className="bg-gradient-to-r from-amber-500 via-pink-600 to-purple-600 bg-clip-text font-mono text-2xl font-bold tracking-tight text-transparent">
          Instagary
        </span>
      </div>
      <div className="px-4 pb-3">
        <Link
          href="/search"
          className="flex h-9 items-center gap-2 rounded-lg bg-zinc-100 px-3 text-sm text-zinc-500 transition-colors hover:bg-zinc-200"
        >
          <SearchIcon className="h-4 w-4" />
          検索
        </Link>
      </div>
    </header>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
