import type { Metadata } from "next";
import { Playfair_Display, Dancing_Script, Poppins } from "next/font/google";
import "./globals.css";
import { content } from "@/lib/content";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const script = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-script",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: `Happy Birthday, ${content.recipientName} 🩷`,
  description: `Sebuah kejutan ulang tahun untuk ${content.recipientName}`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className={`${display.variable} ${script.variable} ${body.variable} font-body bg-void text-white antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
