import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "المتميز للألومنيوم",
  description: "تصميم وتصنيع المطابخ، الشبابيك، والأبواب بأعلى معايير الجودة",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
