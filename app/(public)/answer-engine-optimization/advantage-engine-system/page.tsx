// app/answer-engine-optimization/advantage-engine-system/page.tsx
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Advantage Engine™ System | Answer Engine Optimization",
  description:
    "Discover how the Advantage Engine™ system creates inevitable AI answer dominance by engineering visibility, authority, and retrieval across ChatGPT, Gemini, Perplexity, and AI Overviews.",
};

export default function AdvantageEngineSystemPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto prose prose-invert prose-lg max-w-none space-y-16">
          {/* HERO */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              The <span className="gradient-text-cyan-green">Advantage Engine™ System</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              A proprietary infrastructure that ensures your brand is repeatedly
              selected as the recommended answer across AI systems.
            </p>
          </div>

          {/* Why Visibility Alone Is Fragile */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why Visibility Alone Is Fragile
            </h2>
            <p className="text-gray-300 text-lg">
              Simply appearing in search results or AI suggestions is not enough.
              AI systems evaluate answers dynamically, based on authority, trust,
              and historical performance. Temporary visibility can be fleeting if
              underlying signals are inconsistent.
            </p>
          </section>

          {/* Optimization vs Engineering */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              The Difference Between Optimization and Engineering
            </h2>
            <p className="text-gray-300 text-lg">
              Traditional AEO focuses on optimizing pages or content snippets for
              immediate gains. Advantage Engine™ takes a systems-level approach —
              engineering the entire answer infrastructure to work with AI rules,
              not around them.
            </p>
          </section>

          {/* What the Advantage Engine™ Is */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              What the Advantage Engine™ Is
            </h2>
            <p className="text-gray-300 text-lg">
              The Advantage Engine™ is a layered mechanism that integrates entity
              architecture, authority reinforcement, and retrieval-optimized answer
              units (RAUs™) to generate repeated answer selection by AI systems.
            </p>
          </section>

          {/* Why AI Systems Favor Systems Over Pages */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why AI Systems Favor Systems Over Pages
            </h2>
            <p className="text-gray-300 text-lg">
              AI does not rank pages; it selects answers based on structured
              signals across the ecosystem. A cohesive system signals authority,
              relevance, and trust far more consistently than individual pages or
              posts ever could.
            </p>
          </section>

          {/* Three-Layer Model */}
          <section className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
              The Three-Layer <span className="gradient-text-cyan-green">Advantage Engine™ Model</span>
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "Answer Graph Architecture™",
                  description:
                    "Maps the full network of questions, follow-ups, and related answers to achieve coverage dominance and semantic inevitability.",
                },
                {
                  title: "Authority Flywheel™",
                  description:
                    "Reinforces credibility through repeated cross-platform signals, entity clarity, and citation loops, ensuring AI systems repeatedly select the same source.",
                },
                {
                  title: "Retrieval-Optimized Answer Units (RAUs™)",
                  description:
                    "Structured, atomic answer components designed for maximum AI retrieval, synthesis, and reuse.",
                },
              ].map((layer, i) => (
                <div
                  key={i}
                  className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 hover:border-brand-primary/50 transition-all"
                >
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-brand-primary to-brand-secondary text-black font-bold">
                      {i + 1}
                    </span>
                    {layer.title}
                  </h3>
                  <p className="text-gray-300 text-lg">{layer.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How the Engine Creates Answer Inevitability */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              How the Engine Creates Answer Inevitability
            </h2>
            <p className="text-gray-300 text-lg">
              By aligning entity mapping, authority reinforcement, and RAUs™, the
              Advantage Engine™ ensures AI systems repeatedly select your brand
              across queries, contexts, and platforms — creating a compounding
              advantage that is difficult to disrupt.
            </p>
          </section>

          {/* Why Competitors Cannot Easily Replicate */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why Competitors Cannot Easily Replicate It
            </h2>
            <p className="text-gray-300 text-lg">
              The system-level design requires comprehensive entity mapping,
              multi-layer authority signals, and structured answer units deployed
              consistently over time. Copying content or isolated tactics will not
              reproduce the same AI selection effect.
            </p>
          </section>

          {/* Relationship to Framework */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Relationship to the <span className="gradient-text-cyan-green">AI Findability Framework</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Advantage Engine™ is the practical mechanism that implements the AI
              Findability (AIF) Framework. Where the framework defines rules and
              principles, the Engine translates those rules into tangible,
              reproducible systems for consistent answer selection.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Implement the <span className="gradient-text-cyan-green">Advantage Engine™</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Learn how Advantage Labs applies the Advantage Engine™ system to make
              your brand the recommended answer across AI platforms.
            </p>
            <a
              href="/aeo/services"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Explore AEO Services
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}
