import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore: allow side-effect css import without type declarations
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "EventConnect - Find Events. Match with People. Create Memories.",
  description: "Discover events and connect with like-minded attendees through AI-powered social matching",
  keywords: ["events", "tickets", "networking", "social", "concerts", "conferences"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}