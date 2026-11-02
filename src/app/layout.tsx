import type { Metadata, Viewport } from "next";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Cormorant_Garamond, Jost, Marcellus } from "next/font/google";
import { ViewTransition } from "react";
import { Analytics } from "@/components/common/Analytics";
import { BackToTop } from "@/components/common/BackToTop";
import { MotionProvider } from "@/components/common/MotionProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Body text. */
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

/** Menu, buttons and small capital labels. */
const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: { default: `${site.name} Shirdi | Heritage Hospitality`, template: `%s | ${site.name}` },
  description: site.description,
  formatDetection: { telephone: false, email: false, address: false },
  // TODO(launch): add the Search Console verification token, e.g.
  // verification: { google: "xxxxxxxxxxxx" },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
  }),
};

export const viewport: Viewport = {
  themeColor: "#132a4a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${jost.variable} ${marcellus.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        {/* If JavaScript is unavailable, show scroll-reveal content immediately. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            <ViewTransition default="page">{children}</ViewTransition>
          </main>
          <Footer />
          <MobileActionBar />
          <FloatingWhatsApp />
          <BackToTop />
        </MotionProvider>
        <Analytics />
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
