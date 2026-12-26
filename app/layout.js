import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { personal, seo, socialLinks } from "@/app/data/portfolio";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: personal.name }],
  creator: personal.name,
  applicationName: `${personal.name} Portfolio`,
  openGraph: {
    type: "profile",
    firstName: "Prayash",
    lastName: "Kunwar",
    title: seo.title,
    description: seo.description,
    siteName: `${personal.name} Portfolio`,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${personal.name} — ${personal.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.title,
  description: seo.description,
  email: `mailto:${personal.email}`,
  image: `${siteUrl}${personal.profileImage}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chandragiri, Kathmandu",
    addressCountry: "NP",
  },
  sameAs: socialLinks
    .filter((link) => link.icon !== "mail")
    .map((link) => link.href),
  knowsAbout: [
    "React",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MERN Stack",
    "REST APIs",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
