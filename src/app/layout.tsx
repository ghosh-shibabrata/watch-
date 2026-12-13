import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VAJRA HOROLOGIE | Indian Luxury Mechanical Timepieces",
  description:
    "Discover Vajra Horologie — precision mechanical watches engineered with in-house Caliber VJ-01 movements, grade-5 titanium cases, and artisan guilloché dials for India's discerning collectors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0b] text-[#f5f3ef] selection:bg-[#006039] selection:text-white">
        {children}
      </body>
    </html>
  );
}
