import type { Metadata } from "next";
import { headers } from "next/headers";
import { navItems } from "./site-data";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const imageUrl = new URL("/og.png", origin).toString();

  return {
    title: { default: "Xuefei (Sophie) Yu | Strategy & International Business", template: "%s | Xuefei Yu" },
    description: "The personal website of Xuefei (Sophie) Yu, a strategy and international business researcher at Hong Kong Polytechnic University.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Xuefei (Sophie) Yu | Strategy & International Business",
      description: "Research on strategy, international business, geopolitics, and strategic leadership.",
      type: "website",
      url: origin,
      images: [{ url: imageUrl, width: 1792, height: 939, alt: "Sophie Yu — Research & Strategy" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Xuefei (Sophie) Yu | Strategy & International Business",
      description: "Research on strategy, international business, geopolitics, and strategic leadership.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a className="site-name" href="/">Xuefei (Sophie) YU</a>
          <nav aria-label="Main navigation">
            {navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
        </header>
        {children}
        <footer>
          <p>© {new Date().getFullYear()} Xuefei (Sophie) Yu</p>
          <a href="mailto:sophie-xuefei.yu@polyu.edu.hk">sophie-xuefei.yu@polyu.edu.hk</a>
        </footer>
      </body>
    </html>
  );
}
