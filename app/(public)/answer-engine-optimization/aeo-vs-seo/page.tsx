// app/answer-engine-optimization/aeo-vs-seo/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO vs SEO | Understand the Difference and Why AEO Wins",
  description:
    "Explore the differences between traditional SEO and Answer Engine Optimization (AEO), and why AEO ensures your brand is discovered, trusted, and selected by AI systems.",
};

export default function AeoVsSeoPage() {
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
              AEO vs SEO: What You Need to Know
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Traditional SEO and Answer Engine Optimization (AEO) approach visibility differently. Understanding the distinction is critical for brands competing in AI-driven discovery.
            </p>
          </section>

          {/* How SEO Works */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How SEO Works
            </h2>
            <p>
              SEO focuses on optimizing web pages and content for search engine indexing and ranking. Keywords, backlinks, and on-page signals drive visibility in search results. Success is measured by ranking positions and traffic.
            </p>
          </section>

          {/* How AEO Works */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How AEO Works
            </h2>
            <p>
              AEO focuses on making brands discoverable, trusted, and repeatedly selected as answers by AI systems. It optimizes entity clarity, authority signals, and structured answer units rather than individual page rankings.
            </p>
            <p>
              The Advantage Engine™ and AI Findability Framework guide the process, ensuring AI systems favor your answers across multiple platforms and assistants.
            </p>
          </section>

          {/* Where SEO Breaks */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Where SEO Breaks
            </h2>
            <p>
              SEO alone cannot guarantee AI recommendation. Rankings are page-centric, but AI systems synthesize multiple sources, assess trust, and prioritize entities over pages. Relying only on SEO risks invisibility in AI-generated answers.
            </p>
          </section>

          {/* Why AEO Supersedes, Not Replaces */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why AEO Supersedes, Not Replaces SEO
            </h2>
            <p>
              AEO does not eliminate SEO—it extends it. SEO ensures your content is indexable and discoverable; AEO ensures your entity is authoritative, answers are selected, and AI systems recognize your brand as the trusted source.
            </p>
          </section>

          {/* When Both Coexist */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              When Both Coexist
            </h2>
            <p>
              Combining SEO and AEO provides the best of both worlds: pages are discoverable and rank well, while your brand becomes the default answer across AI systems. Together, they maximize both human and AI-driven visibility.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ensure Your Brand Is the Recommended Answer
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Discover how AEO can complement your SEO strategy and secure AI visibility.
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
