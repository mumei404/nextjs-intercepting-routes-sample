import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Intercepting Routes Sample",
};

// ルートレイアウト。
// children に加えて modal という props を受け取っているのがポイント。
// これは src/app/@modal という「パラレルルート（名前付きスロット）」に対応する。
// intercept した画面はこの modal スロットに入り、children（通常の画面）と一緒に
// 同時描画される。
export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
        {modal}
      </body>
    </html>
  );
}
