import { redirect } from "next/navigation";

// サンプルの入口。フィード /post に飛ばすだけ。
export default function Home() {
  redirect("/post");
}
