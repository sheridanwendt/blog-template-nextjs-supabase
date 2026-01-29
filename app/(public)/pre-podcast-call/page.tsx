import { Mic, Headphones, CheckCircle } from "lucide-react";

export function generateMetadata() {
  const title = "Pre-Podcast Call - Advantage Labs AI";
  const description =
    "Schedule a Pre-Podcast Call to prepare for your podcast recording session.";
  const imageUrl = `/api/og?headline=Pre-Podcast Call&subheadline=Schedule a Pre-Podcast Call to prepare for your podcast recording session.`;

  return {
    title,
    description,
    noindex: true,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/pre-podcast-call`,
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

export default function PrePodcastCall() {
  return (
    <>
      <div className="min-h-screen bg-black">
        <main className="relative pt-32 pb-20 px-4">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow"></div>
          </div>

          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>

          <div className="absolute inset-0 opacity-30">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-6">
                <Mic className="w-12 h-12 text-brand-primary animate-pulse" />
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">
                  <span className="gradient-text-cyan-green animate-gradient">
                    Pre-Podcast Call
                  </span>
                </h1>
              </div>

              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12">
                Preparing to join us on our podcast? Schedule a Pre-Podcast Call
                to go over the structure, topics, and goals for the episode.
                This ensures your recording session is smooth, focused, and
                productive.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
                <div className="flex items-start gap-4 p-6 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 group">
                  <Headphones className="w-8 h-8 text-brand-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white mb-2">
                      Structured Planning
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Confirm the topic, key points, and set clear goals
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-6 bg-linear-to-br from-brand-secondary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-secondary/30 hover:border-brand-secondary/50 transition-all duration-300 group">
                  <CheckCircle className="w-8 h-8 text-brand-secondary shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white mb-2">
                      Smooth Recording
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Prepare for a focused, productive session
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-xl md:rounded-2xl border border-brand-primary/30 p-2 md:p-8 lg:p-12 glow-cyan shadow-2xl">
              <div className="bg-black/40 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-4 border border-brand-primary/20">
                <iframe
                  src="https://api.advantagelabs.ai/widget/booking/NPIs9BTO69hj0oeh4rMO"
                  style={{
                    width: "100%",
                    border: "none",
                    overflow: "hidden",
                    minHeight: "1000px",
                  }}
                  scrolling="no"
                  id="rAiSoGPRao7QaTF05eGu_1763091211056"
                  title="Pre-Podcast Call Booking Calendar"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
