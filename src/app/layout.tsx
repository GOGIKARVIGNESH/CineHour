import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import "./experience.css";
import { Brand, Chrome } from "@/components/chrome";
import { RegisterWorker } from "@/components/pwa";
import { siteOrigin } from "@/lib/supabase";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: { default: "CineHour | Every mood has a movie", template: "%s | CineHour" },
  description: "Discover films and series through your mood, your taste and the cinema you love.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
  openGraph: { type: "website", siteName: "CineHour", images: ["/social-card.png"] },
  appleWebApp: { capable: true, title: "CineHour", statusBarStyle: "black-translucent" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#101010" };
const theme = "try { document.documentElement.dataset.theme = localStorage.getItem('cinehour-theme') === 'light' ? 'light' : 'dark'; } catch {}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: theme }}/></head>
    <body>
      <Chrome />
      <main id="main">{children}</main>
      <footer className="site-footer"><div className="shell footer-inner">
        <div><Brand/><p>Discover. Explore. Watch.</p></div>
        <nav aria-label="Footer"><Link href="/explore">Explore</Link><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/attribution">Attribution</Link></nav>
      </div></footer>
      <RegisterWorker />
    </body>
  </html>;
}
