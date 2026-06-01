import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/components/QueryProvider";

export const metadata: Metadata = {
  title: "청약 대시보드",
  description: "한국부동산원 청약홈 공공데이터 기반 청약 정보 대시보드",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full bg-slate-50">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
