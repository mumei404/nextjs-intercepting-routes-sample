"use client";

import { useRouter } from "next/navigation";

// 一つ前の画面に戻るボタン。intercept 版の結果画面で使う。
// router.back() でスタックを1つ戻る（結果 → 検索 → フィード）。
export function BackButton() {
  const router = useRouter();
  return (
    <button type="button" onClick={() => router.back()}>
      戻る
    </button>
  );
}
