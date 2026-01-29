// app/answer-engine-optimization/for-saas/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO for SaaS | Become the Recommended Answer in AI Systems",
  description:
    "Answer Engine Optimization for SaaS companies focuses on category authority, long buying cycles, and AI-mediated discovery to ensure your product is chosen as the trusted answer.",
};

export default function AEOForSaaSPage() {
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
              Answer Engine Optimization for SaaS
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Ensure your SaaS product is discovered, trusted, and selected by AI systems across long buying cycles and complex decision paths.
            </p>
          </section>

          {/* SaaS Question Patterns */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              SaaS-Specific Question Patterns
            </h2>
            <p>
              SaaS companies face unique AI discovery challenges. Questions about integrations, pricing tiers, compliance, and use-case scenarios dominate AI queries. Optimizing for these patterns ensures your product answers the right questions at the right time.
            </p>
          </section>

          {/* Category Authority vs Feature SEO */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Category Authority vs Feature SEO
            </h2>
            <p>
              AI systems prioritize brands that demonstrate category authority rather than just individual feature optimization. While feature SEO may help visibility in traditional search, AEO ensures your brand is the trusted answer across the entire SaaS category.
            </p>
          </section>

          {/* Long Buying Cycles and AI Mediation */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Long Buying Cycles and AI Mediation
            </h2>
            <p>
              SaaS products often involve complex, multi-stakeholder purchasing decisions. AI systems now mediate discovery and recommendations throughout these cycles. Advantage Engine™ strategies ensure your product remains top-of-mind and trusted at every stage of the decision process.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Become the <span className="gradient-text-cyan-green">Recommended SaaS Answer</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              See how your SaaS company can dominate AI recommendations and category authority.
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
