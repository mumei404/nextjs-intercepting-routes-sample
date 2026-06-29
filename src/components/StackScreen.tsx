"use client";

import { useRouter } from "next/navigation";

// スタックの最前面に重なる画面のラッパ。右からスライドインし、戻るボタンで
// router.back() する（= 一つ下の画面に戻る）。intercept された結果画面で使う。
export default function StackScreen({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <div className="animate-slide-in absolute inset-0 z-30 flex flex-col bg-white">
      <header className="flex items-center gap-3 border-b border-zinc-200 px-2 py-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="戻る"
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
        </button>
        <h1 className="text-base font-semibold">{title}</h1>
      </header>
      <div className="flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}
