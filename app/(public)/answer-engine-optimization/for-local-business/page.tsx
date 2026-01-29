// app/answer-engine-optimization/for-local-business/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO for Local Businesses | Dominate AI Recommendations",
  description:
    "Local businesses can leverage Answer Engine Optimization (AEO) to maximize visibility, trust, and selection in AI systems like ChatGPT, Google AI Overviews, and other assistants.",
};

export default function AeoForLocalBusinessPage() {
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
              Answer Engine Optimization for Local Businesses
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Local businesses can capture AI-driven visibility by ensuring their entity, location, and expertise are trusted and recommended across AI assistants and platforms.
            </p>
          </section>

          {/* Local Entity Dominance */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Local Entity Dominance
            </h2>
            <p>
              AI systems prioritize clearly defined and verified entities. For local businesses, this means accurately representing your business name, address, categories, services, and hours of operation in a machine-readable format.
            </p>
            <p>
              Proper entity definition establishes trust, prevents misattribution, and ensures AI assistants can confidently recommend your business to nearby users.
            </p>
          </section>

          {/* Proximity + Trust Signals */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Proximity + Trust Signals
            </h2>
            <p>
              Local relevance is not just geographic. AI systems combine proximity with signals like reviews, citations, and consistent cross-platform presence. Advantage Engine™ strategies ensure your business is both visible and trusted in your local area.
            </p>
            <p>
              Consistent updates, third-party validation, and structured local data help AI assistants recognize your business as the authoritative choice.
            </p>
          </section>

          {/* AI Overviews & Assistants */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              AI Overviews & Assistants
            </h2>
            <p>
              AI-powered systems like ChatGPT, Google AI Overviews, and Gemini synthesize local business information to answer user questions. Your brand must be discoverable, correctly attributed, and positioned as the most authoritative answer in your local context.
            </p>
            <p>
              Using AEO principles, local businesses can become the default recommendation, increasing inbound inquiries and conversions from AI-driven interactions.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Dominate Local AI Recommendations
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              See how your business can become the trusted answer for local AI queries.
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
