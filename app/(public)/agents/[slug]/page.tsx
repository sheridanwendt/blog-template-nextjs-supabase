import { CheckCircle, Sparkles, Zap, ArrowRight, Loader2 } from "lucide-react";
import { getAgentBySlug, getAgentSlugs } from "@/server/agents";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-static";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await getAgentSlugs({ supabase: supabase });

  return data.map((item: { slug: string }) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const { data: agent, message, success } = await getAgentBySlug(slug);

  if (!success || !agent) {
    return {
      title: "Agent Not Found",
    };
  }

  const title = agent.title;
  const description = agent.meta_description;
  const imageUrl = `/api/og?headline=${encodeURIComponent(
    agent.title || ""
  )}&subheadline=${encodeURIComponent(agent.short_description || "")}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/agents/${slug}`,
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
export default async function AgentPage({ params }: Props) {
  const { slug } = await params;

  const { data: agent, message, success } = await getAgentBySlug(slug);

  if (!agent) {
    return (
      <>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-brand-primary animate-spin mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              Loading agent information...
            </p>
          </div>
        </div>
      </>
    );
  }

  if (!success || !agent) {
    return (
      <>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Agent Not Found
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              {message || "This agent does not exist."}
            </p>
            <Link
              href="/agents"
              className="px-6 py-3 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-semibold hover:scale-105 transition-all"
            >
              View All Agents
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* <SEO title={agent.meta_title} description={agent.meta_description} /> */}
      <div className="min-h-screen bg-black">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-32">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
          </div>

          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>

          <div className="absolute inset-0 opacity-30">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto text-center z-10">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-linear-to-r from-brand-primary/20 to-brand-secondary/20 rounded-full border border-brand-primary/50">
              <Sparkles className="w-5 h-5 text-brand-secondary" />
              <span className="text-brand-secondary font-semibold">
                Advantage Labs Agent
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {agent.title}
            </h1>

            {agent.tagline && (
              <p className="text-2xl md:text-3xl font-semibold gradient-text-cyan-green animate-gradient mb-6">
                {agent.tagline}
              </p>
            )}

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              {agent.short_description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="'/strategy-session'"
                className="group px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-2 hover:scale-105 glow-button"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/agents"
                className="group px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-lg font-semibold text-lg border-2 border-brand-primary/50 hover:bg-brand-primary/10 hover:border-brand-primary transition-all duration-300 flex items-center gap-2 hover:scale-105"
              >
                View All Agents
                <Zap className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                <span className="gradient-text-cyan-green animate-gradient">
                  Capabilities
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                {agent.capabilities}
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Key{" "}
                <span className="gradient-text-cyan-green animate-gradient">
                  Features
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.isArray(agent.key_features) &&
                agent.key_features.map((feature, i) => (
                  <div
                    key={i}
                    className="group flex items-start gap-4 p-6 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                        <p className="text-white font-semibold">
                          {feature?.toString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Perfect For{" "}
                <span className="gradient-text-cyan-green animate-gradient">
                  These Use Cases
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.isArray(agent.use_cases) &&
                agent?.use_cases.map((useCase, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 glow-cyan"
                  >
                    <div className="flex items-center justify-center w-10 h-10 bg-linear-to-br from-brand-primary to-brand-secondary rounded-lg shrink-0">
                      <span className="text-black font-bold text-lg">
                        {i + 1}
                      </span>
                    </div>
                    <p className="text-lg text-gray-300 leading-relaxed">
                      {useCase?.toString()}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
          </div>

          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to{" "}
              <span className="gradient-text-cyan-green animate-gradient">
                Transform Your Business?
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's discuss how {agent.title} can help you achieve your goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/strategy-session"
                className="group px-10 py-5 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-xl shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-3 hover:scale-105 glow-button-strong"
              >
                Book Strategy Session
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/agents"
                className="group px-10 py-5 bg-white/5 backdrop-blur-sm text-white rounded-lg font-bold text-xl border-2 border-brand-primary/50 hover:bg-brand-primary/10 hover:border-brand-primary transition-all duration-300 flex items-center gap-3 hover:scale-105"
              >
                Explore Other Agents
                <Zap className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
