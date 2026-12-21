import type { Metadata, Viewport } from "next";
import { Noto_Serif_Display, Schibsted_Grotesk } from "next/font/google";
import CallButton from "@/components/CallButton";
import JsonLd from "@/components/JsonLd";
import { MotionRoot } from "@/components/Reveal";
import { contact, phones, siteUrl, social } from "@/constants";
import { serviceHref, services } from "@/constants/services";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-schibsted",
  display: "swap",
});

// the headlines: the serif of the client's Instagram posts
const serif = Noto_Serif_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  variable: "--font-serif",
  display: "swap",
});

const title = "Bajica Smederevo | Građevinska firma, restauracija i podovi";
const description =
  "Porodična građevinska firma iz Smedereva od 1980-ih godina: restauracija nasleđa, građevinski radovi, epoksidni i mikrocementni podovi.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Bajica Smederevo" },
  description,
  applicationName: "Bajica Smederevo",
  keywords: [
    "Bajica Smederevo",
    "građevinska firma Smederevo",
    "restauracija fasade",
    "sanacija fasade",
    "teraco pod",
    "epoxy pod",
    "restauracija mermera",
    "sanacija objekata",
  ],
  authors: [{ name: "Bajica Smederevo" }],
  creator: "Bajica Smederevo",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Bajica Smederevo", locale: "sr_RS", title, description },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true, email: true },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4F3EE",
};

// The firm, once for every page: search engines read who it is, where, and how to reach it
const business = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${siteUrl}/#firma`,
  name: "Bajica Smederevo",
  description,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/assets/logo.svg`,
  image: `${siteUrl}/opengraph-image.png`,
  foundingDate: "1980", // the client: "osnovani 1980-ih godina"
  slogan: "Oživljavamo istoriju, gradimo budućnost",
  email: contact.email,
  telephone: phones.map((p) => p.e164),
  address: { "@type": "PostalAddress", addressLocality: "Smederevo", addressCountry: "RS" },
  areaServed: { "@type": "Country", name: "Srbija" },
  ...(social.length > 0 && { sameAs: social.map((s) => s.href) }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Usluge",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${siteUrl}${serviceHref(s)}` },
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sr" className={`${schibsted.variable} ${serif.variable}`} data-type="service">
      <body>
        <JsonLd data={business} />
        <MotionRoot>
          {children}
          <CallButton />
        </MotionRoot>
      </body>
    </html>
  );
}
