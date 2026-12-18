import type { Metadata } from "next";
import {
  Geist_Mono,
  Inter,
  Libre_Baskerville,
  Manrope,
  Noto_Sans_Gujarati,
} from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SITE_URL } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const notoGujarati = Noto_Sans_Gujarati({
  variable: "--font-gujarati",
  weight: ["400", "500", "600", "700"],
  subsets: ["gujarati"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Swami Vivekanand College of Commerce and Arts, Palitana",
    template: "%s | SVCCA Palitana",
  },
  description:
    "Official website of Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India. Explore Commerce and Arts programmes, admissions, faculty, student corner, and notices.",
  keywords: [
    "Swami Vivekanand College of Commerce and Arts",
    "Palitana College",
    "Commerce College Palitana",
    "Arts College Palitana",
    "Bhavnagar Gujarat Higher Education",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["gu_IN"],
    siteName: "Swami Vivekanand College of Commerce and Arts, Palitana",
    title: "Swami Vivekanand College of Commerce and Arts, Palitana",
    description:
      "Official institutional website for Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India.",
    images: [{ url: "/images/campus-placeholder.svg", width: 1200, height: 720 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swami Vivekanand College of Commerce and Arts, Palitana",
    description:
      "Official website of Swami Vivekanand College of Commerce and Arts, Palitana, Gujarat, India.",
    images: ["/images/campus-placeholder.svg"],
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/?lang=en",
      "gu-IN": "/?lang=gu",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${libreBaskerville.variable} ${notoGujarati.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F4ED] text-[#252A26]">
        <LanguageProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
