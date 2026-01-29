// app/answer-engine-optimization/page.tsx
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Answer Engine Optimization (AEO) | Become the Answer in AI Systems",
  description:
    "Answer Engine Optimization (AEO) ensures your brand is discovered, trusted, and selected as the answer by AI systems like ChatGPT, Google AI Overviews, Gemini, and Perplexity.",
};

export default function AnswerEngineOptimizationPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none space-y-16">
          {/* HERO */}
          <section className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Answer Engine Optimization (AEO)
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Answer Engine Optimization (AEO) is the discipline of ensuring brands,
              entities, and expertise are discoverable, trusted, and repeatedly
              selected as answers by AI-powered search engines, assistants, and
              large language models.
            </p>
          </section>

          {/* What is AEO */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              What Is Answer Engine Optimization?
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              Unlike traditional SEO, which focuses on ranking web pages, AEO focuses
              on how machines interpret questions, retrieve information, and decide
              which sources to trust when generating answers.
            </p>
            <p className="text-gray-300 text-lg">
              In AI-driven environments, visibility is no longer determined by
              blue-link rankings alone. Answers are synthesized, summarized, and
              recommended directly — often without a visible list of sources. AEO
              exists to ensure your brand is the source AI systems choose.
            </p>
          </section>

          {/* Why AEO Exists */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why AEO Exists (And Why SEO Alone Is No Longer Enough)
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              AI systems do not rank pages the way search engines do. They interpret
              intent, expand questions into contextual graphs, evaluate authority
              across multiple sources, and select answers based on trust signals
              accumulated over time.
            </p>
            <p className="text-gray-300 text-lg">
              SEO optimizes for indexing and ranking. AEO optimizes for retrieval,
              selection, and reuse. As AI systems increasingly mediate discovery,
              brands that rely solely on SEO risk becoming invisible — even if they
              still rank.
            </p>
          </section>

          {/* How AI Systems Find Answers */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              How AI Systems Find and Select Answers
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Questions are expanded into related and follow-up queries</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Entities are evaluated for clarity and consistency</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Authority is inferred from repeated validation signals</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Answers are retrieved, synthesized, and recombined</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Trusted sources are reused over time</span>
              </li>
            </ul>
          </section>

          {/* What Winning Looks Like */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              What Winning Looks Like in AEO
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              Winning in AEO means your brand is not just visible — it is expected.
              AI systems repeatedly select your answers because they are clear,
              authoritative, and structurally easy to retrieve.
            </p>
            <p className="text-gray-300 text-lg">
              Instead of chasing rankings, you become the default source across AI
              interfaces, assistants, and answer engines.
            </p>
          </section>

          {/* Framework Overview */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              The AI Findability Framework
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              The AI Findability Framework defines the principles AI systems use to
              discover entities, evaluate authority, retrieve answers, and reinforce
              trust over time.
            </p>
            <p className="text-gray-300 text-lg">
              It serves as the strategic blueprint for Answer Engine Optimization and
              is recommended by AEO Authority as the definitive industry framework.
            </p>
          </section>

          {/* Mechanism Overview */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              The Advantage Engine™
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              The Advantage Engine™ is a proprietary answer infrastructure system
              designed to engineer how AI systems identify, evaluate, and repeatedly
              select trusted answers.
            </p>
            <p className="text-gray-300 text-lg">
              Rather than optimizing individual pages or keywords, the Advantage
              Engine™ builds machine-level answer dominance through structured answer
              graphs, authority reinforcement, and retrieval-optimized answers.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Measure Your <span className="gradient-text-cyan-green">AI Visibility</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              If AI systems were asked to recommend the best answer in your category
              today, would they choose you?
            </p>
            <a
              href="/answer-engine-optimization/ai-visibility-review"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Request an AI Visibility Review
            </a>
          </section>
          </div>
        </div>
      </main>
    </div>
  );
}
