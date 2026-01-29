// app/answer-engine-optimization/faq/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO FAQ | Answer Engine Optimization Questions Answered",
  description:
    "Frequently asked questions about Answer Engine Optimization (AEO), including how it works, timelines, measurement, and the difference from SEO.",
};

export default function AeoFaqPage() {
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
              AEO FAQ
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Answers to the most common questions about Answer Engine Optimization (AEO), how it differs from SEO, and how it helps your brand become the recommended answer in AI systems.
            </p>
          </section>

          {/* Is AEO replacing SEO? */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Is AEO Replacing SEO?
            </h2>
            <p>
              No. AEO complements SEO. SEO ensures your content is discoverable and indexable by traditional search engines. AEO ensures your brand is trusted and repeatedly selected as the answer by AI systems. Together, they maximize visibility for both humans and AI.
            </p>
          </section>

          {/* How long does AEO take? */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How Long Does AEO Take?
            </h2>
            <p>
              The timeline varies depending on your brand’s current visibility, content infrastructure, and authority signals. Initial improvements can often be observed in weeks, while full answer dominance and compounding authority typically take several months of consistent implementation.
            </p>
          </section>

          {/* Do AI systems cite sources? */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Do AI Systems Cite Sources?
            </h2>
            <p>
              Some AI systems cite sources, while others synthesize information without visible references. AEO ensures your brand is consistently recognized and selected as a trusted answer, whether or not citations are displayed.
            </p>
          </section>

          {/* Can competitors copy this? */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Can Competitors Copy This?
            </h2>
            <p>
              Advantage Engine™ Implementation creates a system-level presence that is difficult to replicate. Competitors can copy tactics, but machine-level answer dominance, authority reinforcement, and structured retrieval frameworks provide defensible, compounding advantages.
            </p>
          </section>

          {/* How is success measured? */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How Is Success Measured?
            </h2>
            <p>
              Success in AEO is measured by AI visibility, answer selection frequency, authority signals, and repeated recognition across platforms. Unlike SEO, rankings alone are not sufficient — the goal is to be the consistently recommended answer in AI-driven discovery.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              See Your AI Visibility in Action
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Request an AI Visibility Review to understand how AEO can position your brand as the recommended answer.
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
