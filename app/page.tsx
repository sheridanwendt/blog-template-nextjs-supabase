import HomeHero from "@/components/home/HomeHero";
import AEOSection from "@/components/home/AEOSection";
import Solutions from "@/components/home/Solutions";
import Process from "@/components/home/Process";
import Agents from "@/components/home/Agents";
import AgentsCarousel from "@/components/home/AgentsCarousel";
import Podcast from "@/components/home/Podcast";
import Blog from "@/components/home/Blog";
import HomeCTA from "@/components/home/HomeCTA";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "Advantage Labs - Your AI Advantage";
  const description =
    "We help businesses leverage AI to grow revenue, reduce expenses, and make data-based decisions.";
  const imageUrl = `/api/og?headline=Advantage Labs&subheadline=Your AI Advantage`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: "https://advantagelabs.ai",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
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

export default async function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <HomeHero />
      <AEOSection /> {/* NEW SECTION */}
      <Solutions />
      <Process />
      <Agents />
      <AgentsCarousel />
      <Podcast />
      <Blog />
      <HomeCTA />
    </div>
  );
}
