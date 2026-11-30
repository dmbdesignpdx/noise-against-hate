import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { BgTexture } from "@/components/bg-texture";
import { Footer } from "@/components/footer";
import { Schema } from "@/components/schema";
import { Shero } from "@/components/shero";
import { PATH } from "@/constants";
import { homeMetaData } from "@/content/meta";
import { siteSchema } from "@/content/structured";
import { cn } from "@/lib/utils";
import "./globals.css";
import { getHexColor } from "@/utils/colors";

const mono = Space_Grotesk({
  display: "swap",
  variable: "--font-heading",
  subsets: ["latin"],
  fallback: ["monospace"],
  adjustFontFallback: false,
});

const sans = Inter({
  display: "swap",
  variable: "--font-sans",
  subsets: ["latin"],
  fallback: ["sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: PATH.home.origin,
  alternates: {
    canonical: PATH.home.href,
  },
  title: {
    default: homeMetaData.title,
    template: `%s | ${homeMetaData.title}`,
  },
  authors: [{ name: homeMetaData.author.name, url: homeMetaData.author.website }],
  formatDetection: {
    telephone: false,
    email: false,
  },
  category: "music",
  openGraph: {
    title: homeMetaData.title,
    description: homeMetaData.description,
    url: PATH.home.href,
    siteName: homeMetaData.title,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: homeMetaData.title,
    description: homeMetaData.description,
  },
};

export const viewport: Viewport = {
  themeColor: getHexColor("neutral", 950),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={cn(sans.variable, mono.variable)}
      data-scroll-behavior="smooth"
      lang="en"
      dir="ltr"
    >
      <body>
        <BgTexture />
        <Shero />
        <main className="pbs-4 pbe-52">{children}</main>
        <Footer />
        <Schema data={siteSchema} />
      </body>
    </html>
  );
}
