// app/answer-engine-optimization/retrieval-optimized-answer-units/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Retrieval-Optimized Answer Units (RAUs™) | Execution Layer of AEO",
  description:
    "Discover how Retrieval-Optimized Answer Units (RAUs™) are designed for AI-first retrieval, synthesis, and repeated selection across platforms.",
};

export default function RAUsPage() {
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
              Retrieval-Optimized Answer Units (RAUs™)
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              The execution layer of the Advantage Engine™. RAUs™ are designed as AI-first answer components that maximize selection probability and machine readability.
            </p>
          </section>

          {/* Why Long-Form Content Is Inefficient */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why Long-Form Content Is Inefficient for AI
            </h2>
            <p>
              Traditional long-form content is optimized for human reading, not AI retrieval. LLMs often extract answers at the sentence or paragraph level, missing nuanced points buried in narrative content.
            </p>
          </section>

          {/* How LLMs Retrieve and Synthesize Answers */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How LLMs Retrieve and Synthesize Answers
            </h2>
            <p>
              Large language models break down questions, match context, and synthesize answers from multiple sources. They prioritize clear, atomic information structures over traditional web pages or articles.
            </p>
          </section>

          {/* What RAUs™ Are */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What Retrieval-Optimized Answer Units (RAUs™) Are
            </h2>
            <p>
              RAUs™ are discrete, AI-ready answer components designed to be easily retrieved, recombined, and reused across AI interfaces. Each RAU focuses on delivering an atomic, structured answer rather than a narrative.
            </p>
          </section>

          {/* Atomic Answers vs Narrative Content */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Atomic Answers vs Narrative Content
            </h2>
            <p>
              Atomic answers provide single, extractable insights. Narrative content, while human-friendly, dilutes AI understanding and retrieval efficiency. RAUs™ prioritize concise, contextually complete information units for maximum selection probability.
            </p>
          </section>

          {/* Structured Reasoning for Machines */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Structured Reasoning for Machines
            </h2>
            <p>
              RAUs™ include structured reasoning elements: clear premises, stepwise logic, and machine-readable relationships. This design enables LLMs to validate, recombine, and reuse answers accurately across queries.
            </p>
          </section>

          {/* How RAUs™ Increase Selection Probability */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How RAUs™ Increase Selection Probability
            </h2>
            <p>
              By structuring answers for clarity, relevance, and extractability, RAUs™ make it easier for AI systems to select, cite, and reuse your brand’s answers. The result is higher repeat visibility across multiple AI platforms.
            </p>
          </section>

          {/* How RAUs™ Are Deployed Across Platforms */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How RAUs™ Are Deployed Across Platforms
            </h2>
            <p>
              RAUs™ can be embedded in web pages, structured data, knowledge bases, or API-driven content endpoints. This flexibility ensures AI systems consistently retrieve and prioritize your answers across search engines, assistants, and AI overviews.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Implement the <span className="gradient-text-cyan-green">Advantage Engine™</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Deploy RAUs™ to engineer your brand as the preferred answer across AI systems.
            </p>
            <a
              href="/answer-engine-optimization/advantage-engine-system"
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
