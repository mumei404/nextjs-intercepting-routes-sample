import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Intercepting Routes — Instagram風サンプル",
  description:
    "Intercepting Routes + Parallel Routes で画面スタックを実装するサンプル",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex items-center justify-center p-0 sm:p-6">
        {/* スマホ風フレーム。children（土台の画面）と modal スロット（オーバーレイ）
            をこの中に重ねて配置する。modal が下の画面の上にスタックされる。 */}
        <div className="relative h-dvh w-full overflow-hidden bg-white text-zinc-900 sm:h-[844px] sm:w-[390px] sm:rounded-[44px] sm:border-8 sm:border-zinc-900 sm:shadow-2xl">
          {children}
          {modal}
        </div>
      </body>
    </html>
  );
}
