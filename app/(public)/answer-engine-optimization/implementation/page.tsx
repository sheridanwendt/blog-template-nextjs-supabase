// app/answer-engine-optimization/implementation/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Engine™ Implementation Phases | Operational Execution for AEO",
  description:
    "Learn how Advantage Engine™ is deployed to operationalize Answer Engine Optimization, with continuous reinforcement and measurable outcomes beyond vanity metrics.",
};

export default function AdvantageEngineImplementationPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none space-y-16">

          {/* HERO */}
          <section className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Advantage Engine™ Implementation
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Translate strategy into operational execution. See how the Advantage Engine™ is deployed across your digital presence to ensure AI systems repeatedly select your answers.
            </p>
          </section>

          {/* Why Strategy Without Implementation Fails */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why Strategy Without Implementation Fails
            </h2>
            <p>
              Even the best Answer Engine Optimization strategy is ineffective if it is not operationalized. AI systems reward consistent, structured, and reinforced answers; a plan alone does not guarantee repeated selection.
            </p>
          </section>

          {/* How the Advantage Engine™ Is Deployed */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How the Advantage Engine™ Is Deployed
            </h2>
            <p>
              Deployment involves architecting the Answer Graph, activating the Authority Flywheel™, and implementing Retrieval-Optimized Answer Units (RAUs™) across your web, content, and entity infrastructure. Each component is designed for maximum AI visibility and repeated answer selection.
            </p>
          </section>

          {/* Implementation Phases Overview */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Implementation Phases Overview
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Discovery & Question Mapping</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Answer Graph Architecture™ Deployment</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Authority Flywheel™ Activation</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">RAUs™ Implementation & Content Structuring</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Monitoring, Auditing & Continuous Reinforcement</span>
              </li>
            </ul>
          </section>

          {/* Continuous Reinforcement Model */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Continuous Reinforcement Model
            </h2>
            <p>
              AI answer dominance is not static. Our model continuously reinforces entity authority, updates answer structures, and monitors AI adoption to maintain compounding visibility and defend against competitive displacement.
            </p>
          </section>

          {/* How AI System Changes Are Managed */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              How AI System Changes Are Managed
            </h2>
            <p>
              As AI systems evolve, we adapt the Advantage Engine™ by monitoring answer selection trends, updating RAUs™, and reinforcing authority signals. This ensures your brand remains the preferred answer despite algorithmic or model changes.
            </p>
          </section>

          {/* Measurement Without Vanity Metrics */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Measurement Without Vanity Metrics
            </h2>
            <p>
              Instead of page views or rankings, we measure success through AI selection frequency, repeated answer reuse, and authority signal reinforcement across platforms. This is true operational measurement aligned with answer engine outcomes.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Book a <span className="gradient-text-cyan-green">Strategy Session</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Take the first step toward operationalizing your AEO strategy with Advantage Engine™ Implementation.
            </p>
            <a
              href="/strategy-session"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Schedule Your Strategy Session
            </a>
          </section>

          </div>
        </div>
      </main>
    </div>
  );
}
