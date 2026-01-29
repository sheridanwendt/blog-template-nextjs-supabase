// app/answer-engine-optimization/authority-expansion/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Authority Expansion™ | Reinforce AI Trust Signals",
  description:
    "Extend your brand's authority beyond owned media with Advantage Authority Expansion™, leveraging third-party signals, citations, and cross-platform reinforcement to ensure AI systems select your answers.",
};

export default function AuthorityExpansionPage() {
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
              Advantage Authority Expansion™
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Reinforce your brand's credibility across AI systems through external validation. Advantage Authority Expansion™ ensures AI repeatedly trusts and selects your answers.
            </p>
          </section>

          {/* Why Owned Media Is Not Enough */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why Owned Media Is Not Enough
            </h2>
            <p>
              While your website and internal content establish a foundation, AI systems also evaluate signals from external sources. Without third-party validation, your authority remains incomplete and fragile.
            </p>
          </section>

          {/* Third-Party Authority Signals */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Third-Party Authority Signals
            </h2>
            <p>
              AI systems track signals like mentions, citations, and references across the web. By cultivating credible external recognition, you enhance trust, reliability, and selection probability.
            </p>
          </section>

          {/* Citation & Mention Engineering */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Citation & Mention Engineering
            </h2>
            <p>
              Systematically generating and reinforcing citations, references, and mentions ensures AI systems repeatedly encounter your brand as a validated source. This process compounds authority over time.
            </p>
          </section>

          {/* Cross-Platform Reinforcement */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Cross-Platform Reinforcement
            </h2>
            <p>
              Extend your brand's credibility across multiple AI platforms, knowledge graphs, and third-party networks. Consistent signals across environments create compounding trust that is difficult for competitors to replicate.
            </p>
          </section>

          {/* Outcome */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Outcome
            </h2>
            <p>
              Advantage Authority Expansion™ ensures your brand is recognized as a trusted authority, not just in your owned media, but across the broader AI ecosystem. This drives repeat selection and protects your answer positions from competitors.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Extend Your <span className="gradient-text-cyan-green">AI Authority</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Reinforce your answers across platforms and ensure AI consistently selects your brand.
            </p>
            <a
              href="/answer-engine-optimization/implementation"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Start Advantage Engine™ Implementation
            </a>
          </section>

        </div>
      </main>
    </div>
  );
}
