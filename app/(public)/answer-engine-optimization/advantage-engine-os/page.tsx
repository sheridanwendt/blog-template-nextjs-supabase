// app/answer-engine-optimization/advantage-engine-os/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Engine OS | Operationalize Your AEO System",
  description:
    "Discover how Advantage Engine OS empowers brands to visualize, monitor, and optimize their AI answer infrastructure at scale.",
};

export default function AdvantageEngineOSPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto prose prose-invert prose-lg max-w-none space-y-16">

          {/* HERO */}
          <section className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Advantage Engine OS
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              The future of Answer Engine Optimization is operational. Advantage Engine OS provides the tooling to monitor, visualize, and optimize your brand's AI answer footprint at scale.
            </p>
          </section>

          {/* Why tooling is inevitable */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why Tooling Is Inevitable
            </h2>
            <p>
              As AI systems mediate discovery, visibility alone is not enough. Brands need real-time insight into how AI selects, ranks, and reuses their answers. Manual processes and tactical interventions cannot scale to match AI complexity — tooling is required.
            </p>
          </section>

          {/* What the OS will enable */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What the OS Will Enable
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Visualize your full Answer Graph architecture</li>
              <li>Track authority signals and citation loops in real time</li>
              <li>Monitor AI answer adoption across platforms</li>
              <li>Identify coverage gaps and optimization opportunities</li>
              <li>Support continuous improvement and reinforcement</li>
            </ul>
          </section>

          {/* Difference between service and OS */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Service vs OS
            </h2>
            <p>
              The Advantage Engine™ service implements the system for you, ensuring your brand achieves AI answer dominance. Advantage Engine OS, by contrast, gives organizations direct visibility and control, operationalizing the system in-house at scale.
            </p>
          </section>

          {/* Who it’s for */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Who It’s For
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Enterprise teams responsible for brand and content strategy</li>
              <li>Agencies managing multiple clients’ AI answer footprints</li>
              <li>Organizations seeking continuous optimization and insight into AI answer selection</li>
            </ul>
          </section>

          {/* Why the foundation matters now */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why the Foundation Matters Now
            </h2>
            <p>
              AI systems are evolving rapidly. Establishing a robust Advantage Engine™ system now ensures your brand is positioned for answer dominance as the ecosystem grows. The OS provides the operational layer to maintain, monitor, and optimize this advantage continuously.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get Early Access to Advantage Engine OS
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Discover how to operationalize your AI answer infrastructure with Advantage Engine OS.
            </p>
            <a
              href="/strategy-session"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-80 transition-opacity"
            >
              Book Your Strategy Session
            </a>
          </section>

        </div>
      </main>
    </div>
  );
}
