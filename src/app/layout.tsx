import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins" 
});

export const metadata: Metadata = {
  title: "Emily Dempsey | Entrepreneur, Bitcoin Educator, Community Builder",
  description: "Emily Dempsey is an entrepreneur, investor, and founder of The Brickell Babes and BONDE — building businesses at the intersection of Bitcoin, business, women's leadership, and modern community.",
  keywords: ["Emily Dempsey", "Bitcoin", "Entrepreneur", "Brickell Babes", "BONDE", "Women's Leadership", "Community Builder"],
  authors: [{ name: "Emily Dempsey" }],
  openGraph: {
    title: "Emily Dempsey | Bitcoin Entrepreneur & Community Builder",
    description: "Founder of The Brickell Babes and BONDE. Building businesses at the intersection of Bitcoin, business, women's leadership, and modern community.",
    type: "website",
    url: "https://emilydempsey.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emily Dempsey | Bitcoin Entrepreneur & Community Builder",
    description: "Founder of The Brickell Babes and BONDE. Building businesses at the intersection of Bitcoin, business, women's leadership, and modern community.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}