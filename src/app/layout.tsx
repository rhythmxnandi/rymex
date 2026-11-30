import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" });

export const metadata: Metadata = {
  title: "Rhythm Nandi | Graphic & UI/UX Designer",
  description: "I turn complex problems into intuitive digital experiences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${pixel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
