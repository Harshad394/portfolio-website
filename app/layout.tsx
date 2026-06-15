import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

import "./globals.css";

export const metadata: Metadata = {
  title: "Harshad Waghmare | Full Stack Developer",
  description:
    "Portfolio of Harshad Waghmare, a Full Stack Developer specializing in the MERN stack, Next.js, Node.js, and modern web applications.",
  keywords: [
    "Harshad Waghmare",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
  ],
  openGraph: {
    title: "Harshad Waghmare | Full Stack Developer",
    description:
      "MERN stack developer building responsive web applications and dependable backend services.",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080a0e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
