import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solana Alpha Hunter",
  description: "Real-time Solana trend analysis and new token detection",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-solana-dark">{children}</body>
    </html>
  );
}
