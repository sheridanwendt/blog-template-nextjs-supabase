import { Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { getAgents } from "@/server/agents";
import Link from "next/link";

export function generateMetadata() {
  const title = "AI Agents - Your Digital Workforce | Advantage Labs AI";
  const description =
    "Explore our collection of AI Agents designed to automate your business processes. From sales coaching to content creation, find the perfect AI solution for your needs.";
  const imageUrl = `/api/og?headline=Your Digital Workforce&subheadline=AI Agents that work 24/7 to automate your most critical business processes.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/agents`,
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

export default async function AgentsListing() {
  const { data: agents, message, success } = await getAgents();

  return (
    <>
      <div className="min-h-screen bg-black">
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden px-4 py-32">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow"></div>
          </div>

          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>

          <div className="absolute inset-0 opacity-30">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto text-center z-10">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-linear-to-r from-brand-primary/20 to-brand-secondary/20 rounded-full border border-brand-primary/50">
              <Sparkles className="w-5 h-5 text-brand-secondary" />
              <span className="text-brand-secondary font-semibold">
                AI Agents
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Your{" "}
              <span className="gradient-text-cyan-green animate-gradient">
                Digital Workforce
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              AI Agents that work 24/7 to automate your most critical business
              processes. Choose from our collection of specialized agents
              designed to scale your operations.
            </p>

            <Link
              href="/strategy-session"
              className="w-fit group px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-2 hover:scale-105 glow-button mx-auto"
            >
              Book Strategy Session
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-7xl mx-auto">
            {!agents ? (
              <div className="text-center py-20">
                <Loader2 className="w-12 h-12 text-brand-primary animate-spin mx-auto mb-4" />
                <p className="text-gray-400 text-lg">Loading agents...</p>
              </div>
            ) : !success ? (
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Failed to Load Agents
                </h2>
                <p className="text-gray-400">{message}</p>
              </div>
            ) : agents.length === 0 ? (
              <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-white mb-4">
                  No Agents Available
                </h2>
                <p className="text-gray-400">
                  Check back soon for new AI agents.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {agents.map((agent) => (
                  <Link
                    key={agent.id}
                    href={`/agents/${agent.slug}`}
                    className="group cursor-pointer p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 hover:scale-105 glow-cyan"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-linear-to-br from-brand-primary to-brand-secondary rounded-xl">
                        <Sparkles className="w-6 h-6 text-black" />
                      </div>
                      <ArrowRight className="w-6 h-6 text-brand-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                      {agent.title}
                    </h3>

                    {agent.tagline && (
                      <p className="text-sm font-semibold text-brand-secondary mb-3">
                        {agent.tagline}
                      </p>
                    )}

                    <p className="text-gray-300 leading-relaxed">
                      {agent.short_description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
          </div>

          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Not Sure Which Agent{" "}
              <span className="gradient-text-cyan-green animate-gradient">
                You Need?
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Book a strategy session and we'll help you identify the perfect AI
              solutions for your business goals.
            </p>

            <Link
              href="/strategy-session"
              className="w-fit group px-10 py-5 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-xl shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-3 hover:scale-105 glow-button-strong mx-auto"
            >
              Book Strategy Session
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
