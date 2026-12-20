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
  title: "Mr Eagle (@web3eaglealpha) — Web3 Marketer & Growth Strategist",
  description:
    "Portfolio of Mr Eagle (Henry Raymond) — Web3 marketer, growth strategist, community builder, and content operator.",
  icons: {
    icon: "/images/eagle-avatar.jpg",
  },
  openGraph: {
    title: "Mr Eagle (@web3eaglealpha) — Web3 Marketer & Growth Strategist",
    description:
      "I build for Web3 teams: Positioning, GTM, Growth, Community, and Content Marketing.",
    type: "website",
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
