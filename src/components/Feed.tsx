"use client";

import { useState } from "react";

// フィード（土台の画面）。各投稿に「いいね」トグルを持たせている。
// この client state が、検索オーバーレイを intercept で開いている間も保持される
// ことが intercepting routes のポイント（フィードは children スロットとして
// マウントされ続けるため、いいねの状態が消えない）。
const POSTS = ["猫の写真", "山の写真", "ごはんの写真"];

export function Feed() {
  return (
    <ul>
      {POSTS.map((title) => (
        <li key={title}>
          <Post title={title} />
        </li>
      ))}
    </ul>
  );
}

function Post({ title }: { title: string }) {
  const [liked, setLiked] = useState(false);

  return (
    <span>
      {title}{" "}
      <button type="button" onClick={() => setLiked((v) => !v)}>
        {liked ? "♥ いいね済み" : "♡ いいね"}
      </button>
    </span>
  );
}
