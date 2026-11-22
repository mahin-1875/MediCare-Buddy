import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MediCare Buddy | Never miss a dose",
  description:
    "MediCare Buddy helps you remember your medicine and keeps your loved ones informed.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-slate-700 antialiased`}>
        {children}
      </body>
    </html>
  );
}