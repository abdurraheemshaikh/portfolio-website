import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/Inter.woff2", weight: "300 600", display: "swap", variable: "--font-inter" });
const grotesk = localFont({ src: "./fonts/SpaceGrotesk.woff2", weight: "400 600", display: "swap", variable: "--font-grotesk" });
const mono = localFont({ src: "./fonts/JetBrainsMono.woff2", weight: "400 500", display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Abdur Raheem Shaikh | Software & AI",
  description:
    "Portfolio of Abdur Raheem Shaikh, a FAST-NUCES Computer Science graduate building full-stack and AI-powered software, including VoxJobs, a voice-driven AI job assistant.",
  icons: { icon: "/icon.svg" },
};

const themeScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('theme-v2')||'dark'}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
