import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

const SITE_TITLE = `${DATA.name} - Applied Scientist & Machine Learning Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: SITE_TITLE,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  authors: [{ name: DATA.name, url: DATA.url }],
  keywords: [
    DATA.name,
    DATA.fullName,
    "SeyyedAmirHossein Ameli Kalkhoran",
    "S. A. Ameli Kalkhoran",
    "Seyed Amirhossein Ameli",
    "Amir Hossein Ameli",
    "Applied Scientist",
    "Machine Learning Engineer",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "profile",
    images: [{ url: DATA.avatarUrl, alt: DATA.name }],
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
  twitter: {
    title: SITE_TITLE,
    card: "summary",
  },
};

// Structured data: this page is the profile of one person. It connects every spelling of the
// name and every profile link (GitHub, LinkedIn, Google Scholar, ...) to this page.
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: DATA.url,
  name: SITE_TITLE,
  dateModified: new Date().toISOString().slice(0, 10),
  mainEntity: {
    "@type": "Person",
    "@id": `${DATA.url}/#person`,
    name: DATA.name,
    alternateName: [
      DATA.fullName,
      "SeyyedAmirHossein Ameli Kalkhoran",
      "S. A. Ameli Kalkhoran",
      "Seyed Amirhossein Ameli",
      "Amir Hossein Ameli",
    ],
    url: DATA.url,
    image: new URL(DATA.avatarUrl, DATA.url).toString(),
    description: DATA.description,
    jobTitle: "Applied Scientist",
    worksFor: { "@type": "Organization", name: "TomTom", sameAs: "https://www.tomtom.com" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sharif University of Technology",
      sameAs: "https://en.wikipedia.org/wiki/Sharif_University_of_Technology",
    },
    address: { "@type": "PostalAddress", addressLocality: "Eindhoven", addressCountry: "NL" },
    knowsAbout: [
      "Machine learning",
      "Foundation models",
      "Generative AI",
      "Computer vision",
      "Large language models",
      "MLOps",
      "Continual learning",
    ],
    email: `mailto:${DATA.contact.email}`,
    sameAs: Object.values(DATA.contact.social)
      .map((social) => social.url)
      .filter((url) => url.startsWith("http")),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
