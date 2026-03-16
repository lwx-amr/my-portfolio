import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://amrhussien.dev"),
  title: "Amr Hussien - Software Engineer",
  description:
    "Software Engineer based in Cairo, Egypt. Building scalable systems with Node.js, TypeScript, microservices, and cloud infrastructure.",
  keywords: ["software engineer", "backend developer", "Node.js", "TypeScript", "Cairo", "Egypt"],
  authors: [{ name: "Amr Hussien" }],
  openGraph: {
    title: "Amr Hussien - Software Engineer",
    description: "Building scalable systems from Cairo to the world.",
    url: "https://amrhussien.dev",
    siteName: "Amr Hussien Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amr Hussien - Software Engineer",
    description: "Building scalable systems from Cairo to the world.",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Amr Hussien",
  jobTitle: "Software Engineer",
  url: "https://amrhussien.dev",
  email: "amrhusmohamed@gmail.com",
  telephone: "+201030040839",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  sameAs: ["https://github.com/lwx-amr", "https://www.linkedin.com/in/amrhussien98"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Cairo University",
  },
};
