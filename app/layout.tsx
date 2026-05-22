import type { Metadata, Viewport } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#0A0F1E",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tgy1221.github.io/visionforge"),
  title: {
    default: "Vision Forge — Computer Vision & AI Engineering · Malaysia",
    template: "%s · Vision Forge",
  },
  description:
    "PhD-led computer vision and AI engineering for industrial and SME clients. Semiconductor inspection, 3D capture, custom AI systems. Published at AAAI 2026.",
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "https://tgy1221.github.io/visionforge",
    siteName: "Vision Forge",
    title: "Vision Forge — Computer Vision & AI Engineering",
    description:
      "PhD-led CV and AI systems for industrial and SME clients. AAAI 2026 research applied to production.",
    images: [{ url: "/assets/og.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vision Forge — Computer Vision & AI Engineering",
    description: "PhD-led CV and AI systems. AAAI 2026. Malaysia.",
    images: ["/assets/og.svg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "Tan Guan Yuan", url: "https://linkedin.com/in/tgy1221" }],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
