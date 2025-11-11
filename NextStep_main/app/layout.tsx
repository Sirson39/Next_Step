import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { generateCSSVariables } from "@/lib/theme-config";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NextStep - Your Australian Journey Starts Here",
  description:
    "Comprehensive support for international students and migrants from Nepal and South Asia. From arrival to permanent residency.",
  generator: "Next Step",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className} style={generateCSSVariables()}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
