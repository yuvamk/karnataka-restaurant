import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karnataka Restaurant | Premium Indian & Indo-Chinese Dining",
  description: "Experience authentic Indian dining at Karnataka. Savor premium South Indian dosa, North Indian curries, and localized Chinese specialties cooked to perfection.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#FFF5D6] text-[#3A201C] font-sans selection:bg-[#C9A24A] selection:text-[#64152F]">
        {children}
      </body>
    </html>
  );
}
