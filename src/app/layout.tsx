import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "سُراد لتنظيم الفعاليات | نصنع الحدث… ونترك الأثر",
    template: "%s | سُراد",
  },
  description:
    "سُراد مؤسسة في جدة متخصصة في تصميم وتنفيذ الفعاليات والتجارب الشبابية: تحديات سُراد، وتجارب سُراد، ومهرجانات سُراد، واستوديو الذات لبرنامج القيم.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
