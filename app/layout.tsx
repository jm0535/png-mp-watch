import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PNG 11th Parliament MP Watchdog",
  description: "Public transparency watchdog for Papua New Guinea's 11th Parliament members, tracking corruption records and parliamentary history from open public records.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
