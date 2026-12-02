import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

const description =
  "A design thinking agency specializing in strategic creativity and measurable results. Based in Addis Ababa, Ethiopia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "STRATIX Studio - A Design Thinking Agency",
    template: "%s | STRATIX Studio",
  },
  description,
  applicationName: "STRATIX Studio",
  openGraph: {
    type: "website",
    siteName: "STRATIX Studio",
    title: "STRATIX Studio - A Design Thinking Agency",
    description,
    locale: "en",
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} antialiased overflow-x-hidden`}
        suppressHydrationWarning
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
