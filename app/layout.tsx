import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Pinterest-Style Discovery",
    template: "%s | Pinterest-Style Discovery"
  },
  description:
    "A photography-first discovery experience with a Pinterest-style masonry grid, Supabase auth, and static GitHub Pages export.",
  openGraph: {
    title: "Pinterest-Style Discovery",
    description:
      "Explore a photography-first masonry grid built with Next.js, Tailwind CSS, and Supabase.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image"
  }
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
