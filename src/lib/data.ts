// モックデータ。実画像は使わず CSS グラデーションで表現するため、各要素に
// グラデーション用のカラーペアを持たせている。

export type Post = {
  id: string;
  username: string;
  avatar: string; // gradient
  image: string; // gradient
  caption: string;
  likes: number;
};

export type Account = {
  username: string;
  name: string;
  avatar: string; // gradient
  followers: string;
};

export type Tag = {
  name: string;
  posts: string;
};

const gradient = (from: string, to: string) =>
  `linear-gradient(135deg, ${from}, ${to})`;

export const posts: Post[] = [
  {
    id: "1",
    username: "tokyo.cafe",
    avatar: gradient("#f9ce34", "#ee2a7b"),
    image: gradient("#ff9a9e", "#fad0c4"),
    caption: "朝のラテと。 ☕️ #cafe #morning",
    likes: 1284,
  },
  {
    id: "2",
    username: "mountain.days",
    avatar: gradient("#a8edea", "#fed6e3"),
    image: gradient("#30cfd0", "#330867"),
    caption: "稜線歩き。最高の天気だった ⛰️ #hiking",
    likes: 3922,
  },
  {
    id: "3",
    username: "neko.life",
    avatar: gradient("#fbc2eb", "#a6c1ee"),
    image: gradient("#f6d365", "#fda085"),
    caption: "日向ぼっこ中の我が家のねこ 🐈 #cat #neko",
    likes: 8431,
  },
  {
    id: "4",
    username: "street.snap",
    avatar: gradient("#84fab0", "#8fd3f4"),
    image: gradient("#5ee7df", "#b490ca"),
    caption: "雨上がりの路地裏 🌇 #streetphotography",
    likes: 642,
  },
  {
    id: "5",
    username: "foodie.gram",
    avatar: gradient("#ffecd2", "#fcb69f"),
    image: gradient("#ff758c", "#ff7eb3"),
    caption: "今日のおやつ 🍰 #sweets #foodie",
    likes: 2105,
  },
];

export const accounts: Account[] = [
  {
    username: "tokyo.cafe",
    name: "Tokyo Cafe Guide",
    avatar: gradient("#f9ce34", "#ee2a7b"),
    followers: "12.4万",
  },
  {
    username: "mountain.days",
    name: "Mountain Days",
    avatar: gradient("#a8edea", "#fed6e3"),
    followers: "8.9万",
  },
  {
    username: "neko.life",
    name: "ねこと暮らす",
    avatar: gradient("#fbc2eb", "#a6c1ee"),
    followers: "33.1万",
  },
  {
    username: "street.snap",
    name: "Street Snap",
    avatar: gradient("#84fab0", "#8fd3f4"),
    followers: "5.2万",
  },
  {
    username: "foodie.gram",
    name: "Foodie Gram",
    avatar: gradient("#ffecd2", "#fcb69f"),
    followers: "21.7万",
  },
  {
    username: "travel.jp",
    name: "Travel Japan",
    avatar: gradient("#667eea", "#764ba2"),
    followers: "44.0万",
  },
];

export const tags: Tag[] = [
  { name: "cafe", posts: "182万件" },
  { name: "hiking", posts: "96万件" },
  { name: "cat", posts: "1.2億件" },
  { name: "streetphotography", posts: "5400万件" },
  { name: "foodie", posts: "3100万件" },
];

export const recentSearches = ["tokyo.cafe", "#hiking", "ねこ", "street.snap"];

export type SearchResult =
  | { kind: "account"; item: Account }
  | { kind: "tag"; item: Tag };

// クエリでアカウント / タグを横断的に絞り込む。
export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase().replace(/^#/, "");
  if (!q) return [];

  const accountHits: SearchResult[] = accounts
    .filter(
      (a) =>
        a.username.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q),
    )
    .map((item) => ({ kind: "account", item }));

  const tagHits: SearchResult[] = tags
    .filter((t) => t.name.toLowerCase().includes(q))
    .map((item) => ({ kind: "tag", item }));

  return [...accountHits, ...tagHits];
}
