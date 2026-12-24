import type { Metadata } from "next";
import { Inter, Ubuntu_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ubuntuMono = Ubuntu_Mono({
  weight: ["400", "700"],
  variable: "--font-ubuntu-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Focus Tasks — The attention-span cure your brain needs",
  description:
    "The todo app and focus companion built for ADHD brains. Single-task flow, seamless stats tracking, and automatic Google Tasks sync.",
  keywords: [
    "ADHD focus",
    "Focus Tasks",
    "GNOME extension",
    "productivity",
    "single tasking",
    "Google Tasks sync",
  ],
  authors: [{ name: "Hassan Aziz", url: "https://www.hassandev.me" }],
  alternates: { canonical: "https://focus.hassandev.me/" },
  openGraph: {
    title: "Focus Tasks — The attention-span cure your brain needs",
    description:
      "I built Focus Tasks because my ADHD brain couldn't focus on one task at a time. Now, I've built a cure. And I'm giving it away for free.",
    type: "website",
    url: "https://extensions.gnome.org/extension/10741/focus-tasks/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ubuntuMono.variable} dark`}>
      <body className="min-h-screen bg-black text-neutral-100 antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
