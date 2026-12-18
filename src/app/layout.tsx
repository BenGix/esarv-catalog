import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "کاتالوگ آنلاین سرو سبز چاپگر | ESARV.com",
  description:
    "کاتالوگ هوشمند و تعاملی گروه سرو سبز چاپگر — بیش از دو دهه تجربه تخصصی در فروش، تعمیر و نگهداری چاپگرها، تجهیزات اداری و راهکارهای شبکه.",
};

export const viewport: Viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazirmatn.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
