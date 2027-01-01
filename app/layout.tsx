import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GIWA PUMP UP",
  description: "Memecoin Launchpad on GIWA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
