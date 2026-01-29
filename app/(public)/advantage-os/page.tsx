import Hero from "@/components/Hero";
import VSLSection from "@/components/VSLSection";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import Transformation from "@/components/Transformation";
import CTA from "@/components/CTA";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "AdvantageOS - Your Entire Business, Automated.";
  const description =
    "Launch your website, funnel, CRM, and client workflows in days — powered by Advantage Labs.";
  const imageUrl = `/api/og?headline=Your Entire Business. Automated.&subheadline=Launch your website, funnel, CRM, and client workflows in days — powered by Advantage Labs.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/advantage-os`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      siteName: "Advantage Labs",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@AdvantageAILabs",
      creator: "@AdvantageAILabs",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default function AdvantageOS() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <VSLSection />
      <Benefits />
      <HowItWorks />
      <Transformation />
      <CTA />
    </div>
  );
}
