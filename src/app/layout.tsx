import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ThemeProvider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Abdalla Diaa | Frontend Developer Portfolio",
  description:
    "Modern, premium portfolio of Abdalla Diaa, a Frontend Developer specialized in React, Next.js, and high-end animations.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Abdalla Diaa",
    "Web Development",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "scroll-smooth selection:bg-primary selection:text-white",
        "font-sans",
        geist.variable,
      )}
    >
      <body
        className={cn(
          "min-h-screen bg-background text-foreground overflow-x-hidden transition-colors duration-300",
          geist.className,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
