import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "经典电影",
  description: "浏览影史经典电影",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="antialiased">
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
