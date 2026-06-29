"use client";

import { useState } from "react";
import type { Post } from "@/lib/data";

// いいねの状態を useState で持つ。検索オーバーレイを開閉してもこの PostCard は
// アンマウントされないため（intercepting routes の効果）、いいね状態が保持される
// ことを確認するデモ用コンポーネント。
export default function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="border-b border-zinc-100 pb-3">
      <div className="flex items-center gap-2 px-4 py-2.5">
        <span
          className="h-8 w-8 rounded-full ring-2 ring-pink-500/40"
          style={{ background: post.avatar }}
        />
        <span className="text-sm font-semibold">{post.username}</span>
      </div>

      <div
        className="aspect-square w-full"
        style={{ background: post.image }}
      />

      <div className="px-4 pt-2.5">
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          className="flex items-center gap-1.5"
          aria-pressed={liked}
        >
          <HeartIcon filled={liked} />
          <span className="text-sm font-semibold tabular-nums">
            {(post.likes + (liked ? 1 : 0)).toLocaleString()}
          </span>
        </button>
        <p className="pt-1.5 text-sm">
          <span className="font-semibold">{post.username}</span> {post.caption}
        </p>
      </div>
    </article>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`h-6 w-6 transition-transform active:scale-90 ${
        filled ? "text-red-500" : "text-zinc-900"
      }`}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
