import type { Metadata } from "next";
import { Inter, Dancing_Script } from "next/font/google"; // Inbuilt fonts
import "./globals.css";

// Inter font normal text ke liye
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Dancing Script aesthetic/cursive text ke liye
const dancingScript = Dancing_Script({ 
  subsets: ["latin"], 
  variable: "--font-fancy" 
});

export const metadata: Metadata = {
  title: "New Year Surprise",
  description: "A special gift for you",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dancingScript.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}