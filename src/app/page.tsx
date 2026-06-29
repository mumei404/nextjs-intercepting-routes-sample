import { redirect } from "next/navigation";

export default function Home() {
  // サンプルの入口は /post（フィード）に固定する。
  redirect("/post");
}
