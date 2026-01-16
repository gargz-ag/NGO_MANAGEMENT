import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter via next/font
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HopeFund - NGO & Donation Platform",
  description: "A secure platform for supporting causes that matter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <main className="min-h-screen bg-gray-50/50">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
