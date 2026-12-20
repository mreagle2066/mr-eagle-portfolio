import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mr Eagle · Henry Raymond — Web3 Marketer & Growth Strategist",
  description:
    "I build for Web3 teams: Positioning, GTM, Growth, Community, and Content Marketing.",
  icons: {
    icon: "/images/eagle-avatar.jpg",
  },
  openGraph: {
    siteName: "Mr Eagle · Henry Raymond",
    title: "Mr Eagle · Henry Raymond — Web3 Marketer & Growth Strategist",
    description:
      "I build for Web3 teams: Positioning, GTM, Growth, Community, and Content Marketing.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mr Eagle · Henry Raymond — Web3 Marketer & Growth Strategist",
    description:
      "I build for Web3 teams: Positioning, GTM, Growth, Community, and Content Marketing.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-[#16110D] text-[#F3ECE0]">
        {children}
      </body>
    </html>
  );
}
