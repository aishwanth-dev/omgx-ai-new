import type { Metadata, Viewport } from "next";
import "@fontsource/caveat/600.css";
import "./globals.css";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://omgx.ai"),
  // Every page's tab reads exactly "OMGX AI".
  title: { default: "OMGX AI", template: "OMGX AI" },
  description:
    "OMGX AI turns complex operational challenges into intelligent, engineered solutions: a 21-day Operations Audit, AI, industrial automation, immersive systems and hardware engineering.",
  icons: [{ rel: "icon", url: "/brand/omgx-mark-64.png", type: "image/png" }],
  openGraph: {
    title: "OMGX AI — Think Beyond. Engineer What's Next.",
    description: "Your plant is losing money. We find where. In 21 days, we map the losses — then we engineer the fix.",
    images: ["/brand/omgx-mark-256.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/SchibstedGrotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
