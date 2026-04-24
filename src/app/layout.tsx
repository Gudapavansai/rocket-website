import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Stellaris X-1 | The Future of Spaceflight",
  description: "Experience the next generation of orbital heavy-lift vehicles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-[#050505]`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}

