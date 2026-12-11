import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import Provider from "@/providers/Provider";
import { Toaster } from "@/components/ui/sonner";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://achmad-portfolio.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Achmad Raihan | ML & Software Engineer",
  description:
    "Achmad Raihan — Machine Learning & Software Engineer in Surabaya, Indonesia. Building deep learning & computer vision models, Hybrid RAG pipelines, and the web and mobile systems that ship them.",
  keywords: [
    "Achmad Raihan",
    "Portfolio",
    "Machine Learning Engineer",
    "Software Engineer",
    "Deep Learning",
    "Computer Vision",
    "Hybrid RAG",
    "pgvector",
    "Ultralytics YOLO",
    "PyTorch",
    "Nvidia NeMo",
    "Django ASGI",
    "Spring Boot",
    "Next.js",
    "React Native",
  ],
  authors: [{ name: "Achmad Raihan" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Achmad Raihan | ML & Software Engineer",
    description: "I build deep learning & computer vision models, and the web and mobile systems that ship them.",
    url: siteUrl,
    siteName: "Achmad Raihan Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Achmad Raihan | ML & Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Achmad Raihan | ML & Software Engineer",
    description: "I build deep learning & computer vision models, and the web and mobile systems that ship them.",
    images: ["/profile.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-icon.png",
  },
  verification: {
    google: "WQJG1ylrQiFJ0QWCEhq6cARngGVho34pxGZgI1Kuxv8",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark scroll-smooth ${bricolage.variable} ${instrumentSerif.variable} ${geist.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)] antialiased">
        <a
          href="#main"
          className="fixed top-3 left-4 z-[60] -translate-y-[240%] rounded-xl bg-[var(--text-primary)] px-3.5 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Provider>{children}</Provider>
        <Toaster richColors closeButton position="top-right" theme="dark" />
      </body>
    </html>
  );
}
