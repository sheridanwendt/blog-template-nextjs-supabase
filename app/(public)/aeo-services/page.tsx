import { Check } from "lucide-react";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "AEO Services - Advantage Labs";
  const description =
    "Answer Engine Optimization (AEO) ensures your business is clearly understood, trusted, and recommended by AI-powered answer engines.";
  const imageUrl = `/api/og?headline=Answer Engine Optimization (AEO) Services&subheadline=Become the Answer in the Age of AI`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/aeo-services`,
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

export default function AEOServices() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-center">
              Answer Engine Optimization (AEO){" "}
              <span className="gradient-text-cyan-green">Services</span>
            </h1>

            <h2 className="text-3xl md:text-4xl font-bold text-white mt-16 mb-6 text-center">
              Become the Answer in the{" "}
              <span className="gradient-text-cyan-green">Age of AI</span>
            </h2>

            <div className="text-gray-300 text-lg leading-relaxed space-y-6 mb-12">
              <p>
                Search is no longer just about rankings and clicks. Today, AI
                systems like ChatGPT, Google AI Overviews, Gemini, Perplexity,
                and voice assistants are becoming the <em>first place</em>{" "}
                people go for answers. These systems don't simply list links —
                they recommend businesses.
              </p>

              <p className="text-xl font-semibold text-white">
                <strong>Answer Engine Optimization (AEO)</strong> ensures your
                business is clearly understood, trusted, and recommended by
                AI-powered answer engines.
              </p>
            </div>

            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                What Is AEO — and Why It{" "}
                <span className="gradient-text-cyan-green">Matters</span>
              </h2>

              <p className="text-gray-300 text-lg mb-6">
                AEO is the practice of optimizing your brand, content, and
                digital signals so AI systems can confidently reference and
                recommend your business in their responses.
              </p>

              <p className="text-gray-300 text-lg mb-6">
                Unlike traditional SEO, which focuses on rankings and traffic,
                AEO focuses on:
              </p>

              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg">
                    How AI understands your brand
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg">
                    Whether AI trusts your authority
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg">
                    If your business is selected as <em>the</em> recommended
                    solution
                  </span>
                </li>
              </ul>

              <p className="text-gray-300 text-lg font-semibold">
                If AI can't clearly interpret who you are, what you do, and why
                you're credible, it will default to your competitors — even if
                you rank well in search.
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              The Advantage Labs{" "}
              <span className="gradient-text-cyan-green">AEO Process</span>
            </h2>

            <p className="text-xl text-gray-300 text-center mb-12">
              We don't guess. We engineer visibility.
            </p>

            <div className="space-y-8 mb-16">
              <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 hover:border-brand-primary/50 transition-all">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-brand-primary to-brand-secondary text-black font-bold">
                    1
                  </span>
                  AI Visibility Audit
                </h3>
                <p className="text-gray-300 text-lg">
                  We analyze how major AI systems currently perceive and
                  reference your business. This includes ChatGPT, Gemini,
                  Perplexity, Google AI Overviews, and other answer engines. We
                  identify gaps, competitive weaknesses, and missed authority
                  signals.
                </p>
              </div>

              <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 hover:border-brand-primary/50 transition-all">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-brand-primary to-brand-secondary text-black font-bold">
                    2
                  </span>
                  AEO Strategy & Authority Blueprint
                </h3>
                <p className="text-gray-300 text-lg">
                  Based on audit findings, we build a custom AEO strategy
                  focused on entity clarity, structured content, authority
                  signals, and brand trust. This roadmap defines exactly what AI
                  needs to confidently recommend your business.
                </p>
              </div>

              <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 hover:border-brand-primary/50 transition-all">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-brand-primary to-brand-secondary text-black font-bold">
                    3
                  </span>
                  Implementation & Optimization
                </h3>
                <p className="text-gray-300 text-lg">
                  We implement the strategy across your website, content,
                  schema, brand assets, and supporting platforms. Every
                  optimization is designed to improve AI comprehension,
                  contextual relevance, and recommendation likelihood.
                </p>
              </div>

              <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 hover:border-brand-primary/50 transition-all">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-brand-primary to-brand-secondary text-black font-bold">
                    4
                  </span>
                  Ongoing Monitoring & Adjustments
                </h3>
                <p className="text-gray-300 text-lg">
                  AI systems evolve constantly. We continuously monitor
                  AI-generated answers, track visibility improvements, and
                  refine signals to maintain and expand your authority over
                  time.
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why{" "}
                <span className="gradient-text-cyan-green">Advantage Labs</span>
              </h2>

              <p className="text-gray-300 text-lg mb-4">
                We specialize in practical, results-driven AI optimization — not
                theory or hype. Our team blends AI strategy, technical
                implementation, and growth systems to help businesses become the
                default answer in their market.
              </p>

              <p className="text-xl font-semibold text-white">
                AEO isn't a one-time tactic. It's a long-term competitive
                advantage.
              </p>
            </div>
          </div>

          <div className="border-t border-brand-primary/30 pt-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Book Your{" "}
                <span className="gradient-text-cyan-green">
                  AI Visibility Review
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Find out how AI systems see your business — and where
                competitors may be winning instead.
              </p>
            </div>

            <div className="mb-16 rounded-2xl overflow-hidden border border-brand-primary/30 glow-cyan">
              <video
                controls
                className="w-full"
                poster="https://storage.googleapis.com/msgsndr/akGNw8rBsqflOlqm8EkB/media/692c7c6896dd5b45e00581e7.png"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/akGNw8rBsqflOlqm8EkB/media/6927974f5f7cbcea87d41e68.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-2 md:p-4 glow-cyan">
              <iframe
                src="https://api.advantagelabs.ai/widget/booking/NYttIX0PpmaM9n67MeI2"
                style={{
                  width: "100%",
                  border: "none",
                  overflow: "hidden",
                  minHeight: "1000px",
                }}
                scrolling="no"
                id="aeo_services_booking_calendar"
                title="Book Your AI Visibility Review"
              />
              <script
                src="https://api.advantagelabs.ai/js/form_embed.js"
                type="text/javascript"
              ></script>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
