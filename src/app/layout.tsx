import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tara Applications | Full Stack Development & Digital Solutions",
  description:
    "Tara Applications delivers premium app development, web development, full-stack solutions, ASO, and digital marketing. Transform your ideas into powerful digital products.",
  keywords: [
    "app development",
    "web development",
    "full stack development",
    "ASO",
    "app store optimization",
    "digital marketing",
    "Tara Applications",
  ],
  openGraph: {
    title: "Tara Applications | Full Stack Development & Digital Solutions",
    description:
      "Premium app development, web development & digital solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
