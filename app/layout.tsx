import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crumb — AI that executes your processes",
  description:
    "Turn your team's scattered knowledge into skills your AI agents can act on. Every team leaves crumbs. Crumb makes them executable.",
  keywords: ["AI agents", "company knowledge", "engineering team", "executable skills", "AI automation"],
  authors: [{ name: "Crumb", url: "https://crumbhq.app" }],
  creator: "Crumb",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://crumbhq.app",
    siteName: "Crumb",
    title: "Crumb — AI that executes your processes",
    description: "Turn your team's scattered knowledge into skills your AI agents can act on.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crumb — AI that executes your processes",
    description: "Turn your team's scattered knowledge into skills your AI agents can act on.",
    creator: "@crumb_hq",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  metadataBase: new URL("https://crumbhq.app"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Crumb",
  url: "https://crumbhq.app",
  logo: "https://crumbhq.app/icon.svg",
  sameAs: ["https://x.com/crumb_hq"],
  description:
    "Turn your team's scattered knowledge into skills your AI agents can act on.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
