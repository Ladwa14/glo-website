
import type { Metadata } from "next";
import { Figtree, Manrope } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "GLO | Beauty, Wellness & Beyond",
  description: "Discover GLO. A thoughtful approach to beauty and wellness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${figtree.variable} ${manrope.variable}`}>
        {children}
      </body>
    </html>
  );
}
