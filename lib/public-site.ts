import type { Metadata } from "next";
import { diagrams, scenes } from "./marketing-images";

export const siteUrl = "https://www.kinesisiq.ca";
const siteName = "KinesisIQ Inc.";

export const publicPages = {
  "/": {
    title: "Governed Predictive Intelligence | KinesisIQ Inc.",
    description:
      "KinesisIQ turns sensor data, service requests and business records into predictions. Aporia checks the evidence before teams act.",
    image: {
      url: "/images/kinesisiq/toronto-waterfront.webp",
      width: 3600,
      height: 2000,
      alt: "Illuminated map of Toronto’s waterfront and skyline",
    },
  },
  "/how-it-works": {
    title: "How KinesisIQ and Aporia Turn Data Into Predictions",
    description:
      "Follow five stages from raw data to a checked prediction. See how teams anticipate traffic delays, municipal service demand and supply chain risks.",
    image: {
      url: diagrams.architecture,
      width: 1376,
      height: 768,
      alt: "How KinesisIQ processes data and Aporia checks predictions before action",
    },
  },
  "/about-us": {
    title: "About KinesisIQ Inc. | Predictive Intelligence and Aporia",
    description:
      "Learn how KinesisIQ Inc. combines forecasting with evidence checks, from Toronto open data to the Blue Water Bridge pilot.",
    image: { ...scenes.civic, width: 1536, height: 1024 },
  },
  "/contact": {
    title: "Contact KinesisIQ Inc. | Request a Demo",
    description:
      "Contact KinesisIQ about a project or request a demo of KinesisIQ and Aporia tailored to your data sources and operational decisions.",
    image: {
      url: "/images/kinesisiq/toronto-skyline.webp",
      width: 1774,
      height: 887,
      alt: "Illustration of Toronto’s skyline",
    },
  },
};

export function publicMetadata(path: keyof typeof publicPages): Metadata {
  const { title, description, image } = publicPages[path];
  const url = siteUrl + path;
  const images = [{ ...image, url: siteUrl + image.url }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName,
      url,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl + "/#organization",
      name: siteName,
      alternateName: "KinesisIQ",
      url: siteUrl + "/",
      logo: siteUrl + "/images/kinesisiq/kinesisiq-logo.png",
      description: publicPages["/"].description,
    },
    {
      "@type": "WebSite",
      name: siteName,
      alternateName: "KinesisIQ",
      url: siteUrl + "/",
      publisher: { "@id": siteUrl + "/#organization" },
    },
  ],
};
