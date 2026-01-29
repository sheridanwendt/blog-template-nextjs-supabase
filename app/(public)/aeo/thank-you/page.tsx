import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "Thank You for Booking - Advantage Labs";
  const description = "How to make the most of your AI Visibility Review.";
  const imageUrl = `/api/og?headline=Thank You for Booking&subheadline=How to make the most of your AI Visibility Review.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/aeo/thank-you`,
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

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              How to Make the Most of Your{" "}
              <span className="gradient-text-cyan-green">
                AI Visibility Review
              </span>
            </h1>
          </div>

          <div className="rounded-2xl overflow-hidden border border-brand-primary/30 glow-cyan">
            <video
              controls
              className="w-full"
              poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%23000' width='1920' height='1080'/%3E%3C/svg%3E%3C/svg%3E"
            >
              <source
                src="https://storage.googleapis.com/msgsndr/akGNw8rBsqflOlqm8EkB/media/6927974f5f7cbcea87d41e68.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </main>
    </div>
  );
}
