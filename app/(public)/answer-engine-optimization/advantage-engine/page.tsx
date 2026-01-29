// app/answer-engine-optimization/advantage-engine/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Engine™ Implementation | Turn AEO Strategy Into Results",
  description:
    "Advantage Engine™ Implementation is the hands-on deployment of the Advantage Engine™ system, ensuring your brand becomes the preferred answer across AI systems.",
};

export default function AdvantageEnginePage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none space-y-16">

          {/* HERO */}
          <section className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Advantage Engine™ Implementation
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Translate the Advantage Engine™ system into actionable results. We help brands become the recommended answer across AI platforms like ChatGPT, Google AI Overviews, Gemini, and Perplexity.
            </p>
          </section>

          {/* What It Is */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What Advantage Engine™ Implementation Is
            </h2>
            <p>
              This service is the hands-on deployment of our proprietary Advantage Engine™ system. We engineer your AI answer infrastructure across content, entity authority, and retrieval layers to ensure AI systems repeatedly select your answers.
            </p>
          </section>

          {/* Problems It Solves */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What Problems It Solves
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">AI systems not selecting your answers consistently</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Fragmented or unclear entity authority across platforms</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Inefficient content structures that AI cannot easily retrieve or reuse</span>
              </li>
            </ul>
          </section>

          {/* How It Differs From SEO Agencies */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How It Differs From SEO Agencies
            </h2>
            <p>
              SEO agencies optimize for search rankings and page traffic. Advantage Engine™ Implementation optimizes for AI selection, authority reinforcement, and answer graph dominance. It’s about engineering inevitable AI visibility rather than chasing traditional keyword positions.
            </p>
          </section>

          {/* What Is Included */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What Is Included (High-Level)
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Answer Graph Architecture™ design and deployment</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Authority Flywheel™ setup and reinforcement strategy</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Retrieval-Optimized Answer Units (RAUs™) deployment</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Mapping to the AI Findability Framework for strategy alignment</span>
              </li>
            </ul>
          </section>

          {/* Mapping to AIF Framework */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How It Maps to the AI Findability Framework
            </h2>
            <p>
              Each implementation pillar — Answer Graph Architecture™, Authority Flywheel™, and RAUs™ — directly aligns with the AI Findability Framework’s phases of discovery, authority evaluation, answer retrieval, and trust reinforcement. This ensures all AEO efforts are strategic, measurable, and machine-readable.
            </p>
          </section>

          {/* Outcomes Clients Can Expect */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What Outcomes Clients Can Expect
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Repeated AI selection across platforms</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Clear, authoritative entity presence recognized by AI systems</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Compounded authority signals that defend against competitors</span>
              </li>
            </ul>
          </section>

          {/* Who This Is (And Is Not) For */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Who This Is (And Is Not) For
            </h2>
            <p>
              Advantage Engine™ Implementation is designed for brands that want to be the recommended answer in AI systems. It is not a DIY SEO service or traditional marketing campaign; it requires strategic alignment with entity authority, answer graphs, and AI retrieval logic.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start with an <span className="gradient-text-cyan-green">AI Visibility Review</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Assess how AI systems currently see your brand and uncover opportunities to become the default answer.
            </p>
            <a
              href="/answer-engine-optimization/ai-visibility-review"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Request Your AI Visibility Review
            </a>
          </section>

          </div>
        </div>
      </main>
    </div>
  );
}
