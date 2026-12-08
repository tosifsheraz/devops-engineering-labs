import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mountain Taste Café | A Taste of the Mountains",
  description:
    "Discover traditional flavours and mountain hospitality with Mountain Taste Café, a fictional restaurant website demonstration.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
