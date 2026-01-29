// app/answer-engine-optimization/answer-graph-architecture/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Answer Graph Architecture™ | Foundational Layer of AEO",
  description:
    "Learn how Answer Graph Architecture™ maps and structures questions, sub-questions, and answer relationships to ensure your brand becomes the central source across AI systems.",
};

export default function AnswerGraphArchitecturePage() {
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
              Answer Graph Architecture™
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              The foundational layer of the Advantage Engine™. Map and structure the full network of questions, sub-questions, and answer relationships to ensure your brand is at the center of AI retrieval.
            </p>
          </section>

          {/* Why Questions Matter */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why Questions Matter More Than Keywords
            </h2>
            <p>
              AI systems do not rank pages—they select answers. Questions, not keywords, drive discovery. By mapping the questions your audience asks, you create the structure AI needs to reliably select your answers.
            </p>
          </section>

          {/* How AI Expands Questions */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How AI Expands Questions Into Graphs
            </h2>
            <p>
              Each query generates follow-up and related sub-questions. AI builds a network of answers by connecting primary, secondary, and contextual questions, forming a dynamic answer graph.
            </p>
          </section>

          {/* What an Answer Graph Is */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What an Answer Graph Is
            </h2>
            <p>
              An answer graph is a structured map of questions, answers, and relationships that AI uses to determine relevance and authority. It shows how your brand connects to the full landscape of user intent.
            </p>
          </section>

          {/* Question Types */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Primary, Secondary, and Contextual Questions
            </h2>
            <p>
              <strong>Primary:</strong> Core questions in your niche.<br />
              <strong>Secondary:</strong> Follow-ups expanding intent.<br />
              <strong>Contextual:</strong> Supporting or related queries that link back to your authoritative answers.
            </p>
          </section>

          {/* How the Architecture Works */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How Answer Graph Architecture™ Works
            </h2>
            <p>
              The system maps every relevant question and positions your content as the center of the network. AI understands the relationships between topics, subtopics, and answers, ensuring your brand is systematically recommended.
            </p>
          </section>

          {/* Coverage vs Rankings */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Coverage Dominance vs Page Rankings
            </h2>
            <p>
              Page rankings are a shallow measure. Answer Graph Architecture™ prioritizes coverage dominance—ensuring your brand owns the entire topic space, not just individual URLs.
            </p>
          </section>

          {/* Semantic Inevitability */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Semantic Inevitability Explained
            </h2>
            <p>
              Semantic inevitability is the result of structured answers across a connected graph. AI systems repeatedly select your answers because your entity is at the center of the network, leaving competitors with fragmented coverage.
            </p>
          </section>

          {/* Brands at the Graph Center */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How Brands Become the Graph Center
            </h2>
            <p>
              Through systematic question mapping, entity clarification, and structured answer deployment, brands can occupy the center of AI answer graphs — making them the default recommended answer across queries.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Evaluate Your <span className="gradient-text-cyan-green">Answer Graph</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Discover how AI systems currently see your brand, and identify gaps in coverage, authority, and answer dominance.
            </p>
            <a
              href="/answer-engine-optimization/ai-visibility-review"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Request an AI Visibility Review
            </a>
          </section>

        </div>
      </main>
    </div>
  );
}
