// 検索結果。intercept 版と標準ルート版で共有する。
// q で固定リストを絞り込んで表示するだけのシンプルなコンポーネント。
const ITEMS = ["猫の写真", "猫カフェ", "山の写真", "山ごはん", "ごはんの写真"];

export function SearchResults({ q }: { q: string }) {
  const hits = ITEMS.filter((item) => item.includes(q));

  return (
    <section>
      <h1>検索結果: {q}</h1>
      <ul>
        {hits.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
