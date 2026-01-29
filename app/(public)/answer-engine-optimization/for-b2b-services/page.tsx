// app/answer-engine-optimization/for-b2b-services/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO for B2B Services | Build Trust and Win High-Consideration Answers",
  description:
    "Leverage Answer Engine Optimization (AEO) to validate expertise, accelerate trust, and capture high-consideration answers for B2B service brands in AI systems.",
};

export default function ForB2BServicesPage() {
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
              AEO for B2B Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Ensure your B2B service brand is discovered, trusted, and selected as the recommended answer in AI systems like ChatGPT, Gemini, Perplexity, and Google AI Overviews.
            </p>
          </section>

          {/* Expertise Validation */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Expertise Validation
            </h2>
            <p>
              High-consideration B2B buyers need confidence before engaging. AEO structures your content, entity signals, and references to demonstrate your domain expertise, making AI systems recognize your authority in your niche.
            </p>
          </section>

          {/* Trust Acceleration */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Trust Acceleration
            </h2>
            <p>
              Trust is earned over time, but AI systems can accelerate it through repeated validation signals, citations, and consistent entity representation. AEO ensures your brand is continuously reinforced as a reliable source.
            </p>
          </section>

          {/* High-Consideration Answers */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              High-Consideration Answers
            </h2>
            <p>
              B2B purchase decisions are complex and require detailed answers. AEO captures high-consideration queries, providing structured, authoritative answers that AI systems select and reuse across buyer touchpoints.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Elevate Your <span className="gradient-text-cyan-green">B2B Service Authority</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let AI systems recognize your expertise and trustworthiness across your service categories.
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
