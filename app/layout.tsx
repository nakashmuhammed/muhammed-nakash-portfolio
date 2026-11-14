import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammed-nakash-portfolio.vercel.app"),
  title: "Muhammed Nakash Latheef — Software Developer",
  description:
    "Portfolio of Muhammed Nakash Latheef, a Dubai-based software developer specializing in React, Next.js, Node.js, and PostgreSQL.",
  keywords: [
    "Muhammed Nakash",
    "Muhammed Nakash Latheef",
    "Software Developer Dubai",
    "Full-Stack Developer Dubai",
    "React Developer",
    "Next.js Developer",
    "Web Developer UAE"
  ],
  authors: [{ name: "Muhammed Nakash Latheef" }],
  creator: "Muhammed Nakash Latheef",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muhammed Nakash Latheef — Software Developer",
    description: "Dubai-based software developer building web applications with React, Next.js, and Node.js.",
    url: "https://muhammed-nakash-portfolio.vercel.app",
    siteName: "Muhammed Nakash Latheef Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Nakash Latheef — Software Developer",
    description: "Dubai-based software developer building web applications with React, Next.js, and Node.js.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full scroll-smooth dark">
      <body className="min-h-full font-sans antialiased text-slate-200 bg-[#090d16] selection:bg-emerald-500/20 selection:text-emerald-300">
        {children}
      </body>
    </html>
  );
}
