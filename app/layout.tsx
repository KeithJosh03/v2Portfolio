import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components";
import { ThemeProvider } from "@/components/theme-provider";
import { PageTransition } from "@/components/page-transition";
import { Analytics } from "@vercel/analytics/next";


export const metadata: Metadata = {
  title: {
    default: "Keith Joshua Salaver — Full Stack & Shopify Developer",
    template: "%s — Keith Joshua Salaver",
  },
  description:
    "Full stack web developer and Shopify developer based in the Philippines.",
  openGraph: {
    type: "website",
    title: "Keith Joshua Salaver — Full Stack & Shopify Developer",
    description:
      "Full stack web developer and Shopify developer based in the Philippines.",
  },
  twitter: {
    card: "summary",
    title: "Keith Joshua Salaver — Full Stack & Shopify Developer",
    description:
      "Full stack web developer and Shopify developer based in the Philippines.",
  },
  icons: {
    icon: "/kj.jpeg?v=2",
    shortcut: "/kj.jpeg?v=2",
    apple: "/kj.jpeg?v=2",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="relative min-h-screen antialiased">
        <ThemeProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}