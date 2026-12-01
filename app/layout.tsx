
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "quaveMusic.com | Music Distribution",
  description:
    "Distribute your music, manage royalties and grow your music career with quaveMusic.com.",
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
