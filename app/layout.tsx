import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { Scrollbar } from "@/components/Scrollbar";
import { StackSections } from "@/components/StackSections";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: {
    default: `${site.brand} · ${site.tagline}`,
    template: `%s · ${site.brand}`,
  },
  description: site.positioning,
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} · ${site.tagline}`,
    description: site.positioning,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} · ${site.tagline}`,
    description: site.positioning,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        {/* Framer writes opacity:0 into the SSR markup for every scroll
            reveal, so with JS off the whole page below the fold is blank.
            This forces them visible; !important beats the inline style. */}
        <noscript>
          <style>{`.reveal-anim{opacity:1!important;transform:none!important}.scrub-step{position:static!important;opacity:1!important;visibility:visible!important;margin-bottom:3rem}`}</style>
        </noscript>
      </head>
      {/* Browser extensions write their own attributes onto <body> before
          React hydrates. Grammarly adds data-gr-ext-installed and
          data-new-gr-c-s-check-loaded, which React then reports as a
          hydration mismatch that no code change can fix. This suppresses the
          comparison for this element's own attributes only: its children are
          still checked, so a real mismatch anywhere inside still surfaces. */}
      <body suppressHydrationWarning>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-accent focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest focus:text-void"
          >
            Skip to content
          </a>
          <SmoothScroll />
          <Cursor />
          <Nav />
          {/* `rise` is the first-paint entrance, CSS only. The page's
            top-level sections are direct children, so StackSections can
            turn them into cards. */}
          <main
            id="main"
            className="rise relative z-[1]"
            style={{ "--rise-y": "0px" } as React.CSSProperties}
          >
            {children}
          </main>
          <Footer />
          <Scrollbar />
          <StackSections />
        </MotionProvider>
      </body>
    </html>
  );
}
