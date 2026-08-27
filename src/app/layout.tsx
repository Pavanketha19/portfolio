import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://purnapavanketa.vercel.app"),
  title: {
    default: "Purna Pavan — Developer • Builder • AI Enthusiast",
    template: "%s | Purna Pavan",
  },
  description:
    "Minimal, production-ready developer portfolio of Purna Pavan — building high-performance web applications and AI-driven experiences.",
  keywords: [
    "Purna Pavan",
    "Purna Pavan Keta",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "AI Enthusiast",
    "Software Engineer Portfolio",
    "Roomster",
  ],
  authors: [{ name: "Purna Pavan" }],
  creator: "Purna Pavan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://purnapavanketa.vercel.app",
    title: "Purna Pavan — Developer • Builder • AI Enthusiast",
    description:
      "Minimal, production-ready developer portfolio of Purna Pavan — building high-performance web applications and AI-driven experiences.",
    siteName: "Purna Pavan Portfolio",
    images: [
      {
        url: "/images/projects/roomster.svg",
        width: 1200,
        height: 630,
        alt: "Purna Pavan Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Purna Pavan — Developer • Builder • AI Enthusiast",
    description:
      "Minimal, production-ready developer portfolio of Purna Pavan — building high-performance web applications and AI-driven experiences.",
    images: ["/images/projects/roomster.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 antialiased min-h-screen flex flex-col selection:bg-neutral-200 dark:selection:bg-neutral-800">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
