import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Girl Reacts to YouTube",
  description: "Interactive storytelling of a girl's reaction to any YouTube video.",
  openGraph: {
    title: "Girl Reacts to YouTube",
    description: "Explore an expressive reaction timeline for your favorite videos.",
    url: "https://agentic-6179e80e.vercel.app",
    siteName: "Girl Reacts",
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-rose-100">
        {children}
      </body>
    </html>
  );
}
