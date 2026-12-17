import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/Inter.woff2", weight: "300 600", display: "swap", variable: "--font-inter" });
const grotesk = localFont({ src: "./fonts/SpaceGrotesk.woff2", weight: "400 600", display: "swap", variable: "--font-grotesk" });
const mono = localFont({ src: "./fonts/JetBrainsMono.woff2", weight: "400 500", display: "swap", variable: "--font-mono" });

const SITE_URL = "https://portfolio-website-olive-psi-84.vercel.app";
const TITLE = "Abdur Raheem Shaikh | Software & AI";
const DESCRIPTION =
  "Computer Science graduate turning customer problems into working software. Full-stack, AI & RAG, DevOps, and VoxJobs, a voice-driven AI job assistant.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Abdur Raheem Shaikh",
  authors: [{ name: "Abdur Raheem Shaikh" }],
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Abdur Raheem Shaikh",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Abdur Raheem Shaikh, Software & AI portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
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
