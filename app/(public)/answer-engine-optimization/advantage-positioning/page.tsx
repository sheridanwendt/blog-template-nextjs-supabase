// app/answer-engine-optimization/advantage-positioning/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Positioning™ | Capture Answer Demand in AI",
  description:
    "Position your brand to capture high-intent questions and become the recommended answer across AI systems with Advantage Positioning™, part of the Advantage Engine™ implementation.",
};

export default function AdvantagePositioningPage() {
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
              Advantage Positioning™
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Capture AI answer demand by understanding intent, mapping high-value questions, and owning your category. Advantage Positioning™ ensures your brand is selected as the recommended answer.
            </p>
          </section>

          {/* How AI Interprets Intent */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How AI Interprets Intent
            </h2>
            <p>
              AI systems evaluate user queries to determine the underlying intent — informational, transactional, or decision-making. Capturing this intent allows brands to deliver answers that are contextually relevant and highly likely to be selected.
            </p>
          </section>

          {/* High-Intent Question Mapping */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              High-Intent Question Mapping
            </h2>
            <p>
              Identify and map high-intent questions that indicate strong purchase, engagement, or conversion potential. By targeting these questions first, your brand positions itself at the point of maximum impact in AI recommendations.
            </p>
          </section>

          {/* Informational vs Decision Queries */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Informational vs Decision Queries
            </h2>
            <p>
              Distinguish between queries that seek general knowledge and those signaling a decision. Informational queries help establish authority, while decision queries are opportunities for direct answer selection and conversion.
            </p>
          </section>

          {/* Category & Niche Answer Capture */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Category & Niche Answer Capture
            </h2>
            <p>
              Position your brand to dominate both broad categories and specific niches. By capturing answers across the spectrum of general and specialized queries, AI systems repeatedly select your brand as the authoritative source.
            </p>
          </section>

          {/* Outcome */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Outcome
            </h2>
            <p>
              Advantage Positioning™ ensures your brand is not only visible but actively chosen by AI systems. By strategically capturing answer demand, you establish predictable, repeatable AI selection across your category and niche.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Capture Your <span className="gradient-text-cyan-green">Answer Demand</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Start positioning your brand for AI selection and maximize your visibility in high-intent queries.
            </p>
            <a
              href="/answer-engine-optimization/implementation"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Start Implementation
            </a>
          </section>

        </div>
      </main>
    </div>
  );
}
