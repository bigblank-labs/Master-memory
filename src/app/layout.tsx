import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hostflow — Operations Dashboard",
  description: "Centralised short-term rental management dashboard for Hostflow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
