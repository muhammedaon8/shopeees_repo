
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHOPEEES | Premium Online Shopping",
  description:
    "Discover fashion, electronics, beauty and accessories at SHOPEEES. Your next-generation online shopping destination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
