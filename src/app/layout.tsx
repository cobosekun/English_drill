import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "@/components/ui/NavBar";

export const metadata: Metadata = {
  title: "英語学習アプリ",
  description: "フラッシュカード・リーディング・ライティングで英語を学ぼう",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased bg-slate-50 min-h-screen">
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}
