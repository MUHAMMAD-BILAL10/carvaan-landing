import type { Metadata, Viewport } from "next";
import { Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://carvaan.app";
const SITE_NAME = "Carvaan";
const SITE_DESCRIPTION =
  "Carvaan is the intelligent ride-sharing platform built exclusively for university students. Share rides, split costs, and travel with compatible companions using smart matching powered by DBSCAN clustering.";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2196F3",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "_vV2gcXXOi2gzkoPk-xgrit3cIYba23C3H3wfNDOtDs",
  },
  title: {
    default: "Carvaan - Smart Ride Sharing for University Students",
    template: "%s | Carvaan",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "ride sharing app",
    "university ride sharing",
    "student carpool",
    "campus carpool",
    "smart ride matching",
    "carvaan",
    "carvaan app",
    "student transportation",
    "share rides university",
    "college ride sharing",
    "affordable rides students",
    "verified student rides",
    "DBSCAN ride matching",
    "group ride sharing",
    "split fare app",
    "campus commute",
    "student commute app",
    "ride sharing pakistan",
  ],
  authors: [{ name: "Carvaan", url: SITE_URL }],
  creator: "Carvaan",
  publisher: "Carvaan",
  applicationName: SITE_NAME,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Carvaan - Smart Ride Sharing for University Students",
    description:
      "Share rides, split costs, and travel with compatible companions. Smart matching built on DBSCAN clustering for university students.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Carvaan - Smart Ride Sharing for University Students",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carvaan - Smart Ride Sharing for University Students",
    description:
      "DBSCAN-based ride matching built for university students. Share rides, split costs, travel with your vibe.",
    images: ["/og-image.png"],
    creator: "@carvaanapp",
    site: "@carvaanapp",
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "Transportation",
  classification: "Ride Sharing Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
          width: 512,
          height: 512,
        },
        sameAs: [],
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Carvaan - Smart Ride Sharing for University Students",
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        applicationCategory: "TravelApplication",
        operatingSystem: "Android, iOS",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          ratingCount: "100",
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Who can use Carvaan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Carvaan is exclusively for verified university students. During sign-up, you'll verify your student ID through our automated verification flow to ensure a trusted community of riders.",
            },
          },
          {
            "@type": "Question",
            name: "How does the smart matching work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our algorithm uses DBSCAN clustering to group riders based on pickup/drop-off proximity, timing flexibility, and personal preferences like music, temperature, and comfort level.",
            },
          },
          {
            "@type": "Question",
            name: "Is Carvaan safe?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Safety is our top priority. Every user is ID-verified, rides are tracked in real-time with GPS, and you can share your trip status with trusted contacts. We also support gender-based ride preferences for added comfort.",
            },
          },
          {
            "@type": "Question",
            name: "How much does Carvaan cost?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Carvaan itself is free to use. You only pay your share of the ride fare, which is automatically split among group members. Most students save up to 60% compared to riding solo.",
            },
          },
          {
            "@type": "Question",
            name: "When will the Carvaan app be available?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We're currently in the final stages of development. Join our waitlist to be among the first to know when we launch and get early access to the app.",
            },
          },
          {
            "@type": "Question",
            name: "Can I be a driver on Carvaan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! If you have a vehicle, you can register as a driver on the platform. Add your vehicle details, set your availability, and earn by giving rides to fellow students on your route.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
