import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { BottomBar } from "@/components/BottomBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.SITE_URL),
  title: site.defaultTitle,
  description: site.defaultDescription,
  openGraph: {
    title: site.defaultTitle,
    description: site.defaultDescription,
    url: site.SITE_URL,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="flex min-h-screen flex-col bg-bg text-text pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <MotionProvider>
          <Header />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <BottomBar />
        </MotionProvider>
      </body>
    </html>
  );
}
