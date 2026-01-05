import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claude Repos Dashboard",
  description: "Track your Claude coding sessions and project progress",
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
