import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/geist-mono/500.css";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Cursor from "@/components/ui/Cursor";

const title = "Faymous Aisida — UI/UX Designer";
const description = "UI/UX designer based in Lagos crafting intuitive digital experiences for fintech, AI, fashion, and beyond.";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: "website", title, description, images: ["/images/cleverfolks-hero.png"] },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0B1311" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
