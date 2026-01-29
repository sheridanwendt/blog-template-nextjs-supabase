// app/answer-engine-optimization/advantage-optimization/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Optimization™ | Maintain AI Answer Dominance",
  description:
    "Ensure your brand retains answer dominance with Advantage Optimization™, leveraging continuous visibility audits, answer gap analysis, and competitive defense strategies for AI systems.",
};

export default function AdvantageOptimizationPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto prose prose-invert prose-lg max-w-none space-y-16">

          {/* HERO */}
          <section className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Advantage Optimization™
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Maintain and grow your brand’s answer dominance across AI systems with ongoing audits, gap analysis, and competitive defense strategies.
            </p>
          </section>

          {/* Why AI Visibility Decays */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why AI Visibility Decays
            </h2>
            <p>
              Even the most dominant answers can lose traction over time. AI systems continuously evolve, sources are updated, and competitors attempt to occupy your positions. Without proactive maintenance, your visibility and trust signals can erode.
            </p>
          </section>

          {/* Retrieval & Selection Audits */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Retrieval & Selection Audits
            </h2>
            <p>
              Advantage Optimization™ regularly audits how AI systems discover, retrieve, and select your answers. This ensures your brand remains consistently chosen as the authoritative source.
            </p>
          </section>

          {/* Answer Gap Analysis */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Answer Gap Analysis
            </h2>
            <p>
              Identify missing or underrepresented answers across your topic areas. By proactively filling these gaps, you increase coverage dominance and reduce the risk of competitors being selected instead of your brand.
            </p>
          </section>

          {/* Competitive Defense */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Competitive Defense
            </h2>
            <p>
              Advantage Optimization™ monitors competitors’ activity and reinforces your answer infrastructure to defend against displacement. AI systems consistently recognize your brand as the most trusted source in your category.
            </p>
          </section>

          {/* Outcome */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Outcome
            </h2>
            <p>
              Your brand maintains compounding authority, semantic inevitability, and answer dominance across AI systems. Instead of reacting to changes, you proactively control how AI selects and trusts your content.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Keep Your <span className="gradient-text-cyan-green">AI Answer Leadership</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Ensure your brand remains the recommended answer in AI systems over time.
            </p>
            <a
              href="/strategy-session"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Book a Strategy Session
            </a>
          </section>

        </div>
      </main>
    </div>
  );
}
