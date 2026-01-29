// app/answer-engine-optimization/advantage-voice/page.tsx

import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advantage Voice™ | Machine-Readable Identity for AEO",
  description:
    "Define and standardize your brand’s entity, authority, and expertise for AI systems with Advantage Voice™ — part of the Advantage Engine™ implementation.",
};

export default function AdvantageVoicePage() {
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
              Advantage Voice™
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Establish a machine-readable identity for AI systems. Advantage Voice™ ensures that AI understands who you are, what you are authoritative about, and how your expertise should be interpreted and selected.
            </p>
          </section>

          {/* What AI Needs to Understand Who You Are */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What AI Needs to Understand Who You Are
            </h2>
            <p>
              AI systems require structured, consistent, and verifiable information to confidently identify your brand as the authoritative answer source. Advantage Voice™ provides the foundation for machine-readable identity.
            </p>
          </section>

          {/* Entity Definition & Disambiguation */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Entity Definition & Disambiguation
            </h2>
            <p>
              Clearly define your entity, including brand, people, and service relationships, and remove ambiguity. AI systems use this definition to correctly associate your answers with your brand across multiple contexts and platforms.
            </p>
          </section>

          {/* E-E-A-T Signal Alignment */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              E-E-A-T Signal Alignment
            </h2>
            <p>
              Align your content, citations, and online presence with Expertise, Experience, Authoritativeness, and Trustworthiness signals (E-E-A-T). This ensures AI systems recognize your authority in relevant domains and contexts.
            </p>
          </section>

          {/* Brand Voice Modeling for AI */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Brand Voice Modeling for AI
            </h2>
            <p>
              Standardize how your brand’s tone, style, and messaging are interpreted by AI. Structured voice modeling ensures answers are consistently presented in your brand’s signature style across all AI interfaces.
            </p>
          </section>

          {/* Structured Data & Schema */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Structured Data & Schema
            </h2>
            <p>
              Implement structured data, schema, and machine-readable markup to signal entity relationships, content types, and authoritative context. This allows AI systems to accurately discover, validate, and select your brand as the answer.
            </p>
          </section>

          {/* Outcome */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Outcome
            </h2>
            <p>
              By deploying Advantage Voice™, your brand is clearly understood, consistently recognized, and trusted by AI systems. It establishes a machine-readable identity that supports repeated answer selection, authority reinforcement, and defensibility across AI interfaces.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Deploy Your <span className="gradient-text-cyan-green">Advantage Voice™</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Start the implementation process and ensure AI systems correctly recognize your brand and authority.
            </p>
            <a
              href="/answer-engine-optimization/implementation"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Start Implementation
            </a>
          </section>

        </div>
      </main>
    </div>
  );
}
