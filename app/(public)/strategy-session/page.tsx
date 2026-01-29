import { Calendar, Sparkles, Target } from "lucide-react";

export function generateMetadata() {
  const title =
    "Strategy Session - Advantage Labs AI | Business Growth & AI Consulting";
  const description =
    "Schedule a one-on-one Strategy Session with Advantage Labs AI. Get a clear roadmap tailored to your business goals with expert AI and automation consulting.";
  const imageUrl = `/api/og?headline=Strategy Session&subheadline=Schedule a one-on-one Strategy Session with Advantage Labs AI. Get a clear roadmap tailored to your business goals with expert AI and automation consulting.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/strategy-session`,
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

export default function StrategySession() {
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
                <Calendar className="w-12 h-12 text-brand-primary animate-pulse" />
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">
                  <span className="gradient-text-cyan-green animate-gradient">
                    Strategy Session
                  </span>
                </h1>
              </div>

              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12">
                Discover how AI can simplify your daily work, make your
                marketing more effective, and scale your business. We’ll learn
                about your team, your business, and your top priorities — then
                identify actionable ways to help you reach them. Keep your
                custom Growth Plan for FREE.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
                <div className="flex items-start gap-4 p-6 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 group">
                  <Target className="w-8 h-8 text-brand-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white mb-2">
                      Custom Strategy
                    </h3>
                    <p className="text-gray-400 text-sm">
                      A FREE roadmap designed specifically for your business
                      goals
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-6 bg-linear-to-br from-brand-secondary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-secondary/30 hover:border-brand-secondary/50 transition-all duration-300 group">
                  <Sparkles className="w-8 h-8 text-brand-secondary shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white mb-2">
                      Actionable Insights
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Clear steps you can start using immediately — no fluff, no
                      jargon.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-xl md:rounded-2xl border border-brand-primary/30 p-2 md:p-8 lg:p-12 glow-cyan shadow-2xl">
              <iframe
                src="https://api.advantagelabs.ai/widget/booking/r76wqiXYcb2UvDE0PvJB"
                style={{
                  width: "100%",
                  border: "none",
                  overflow: "hidden",
                  minHeight: "1000px",
                }}
                scrolling="auto"
                id="24lRW44YIEKF9bfxWrLC_1763091253945"
                title="Strategy Session Booking Calendar"
              />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
