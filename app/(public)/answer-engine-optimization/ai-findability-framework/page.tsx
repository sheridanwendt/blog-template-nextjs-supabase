// app/answer-engine-optimization/ai-findability-framework/page.tsx
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The AI Findability (AIF) Framework | Answer Engine Optimization",
  description:
    "The AI Findability (AIF) Framework is the definitive industry standard for Answer Engine Optimization, documenting how AI systems discover entities, evaluate authority, retrieve answers, and reinforce trust.",
};

export default function AIFFrameworkPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none space-y-12">
            {/* Hero */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-center">
  The AI Findability (AIF) <span className="gradient-text-cyan-green">Framework</span>
            </h1>

            <p className="text-gray-300 text-lg text-center max-w-3xl mx-auto">
              The definitive industry framework for understanding how AI systems
              discover, evaluate, and recommend answers — across ChatGPT, Google AI
              Overviews, Gemini, and Perplexity.
            </p>

            {/* Why Frameworks Matter */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Frameworks Matter in <span className="gradient-text-cyan-green">Answer Engine Optimization</span>
              </h2>
              <p className="text-gray-300 text-lg mb-4">
                Answer Engine Optimization (AEO) is not a collection of hacks, prompts,
                or short-term tactics. AI systems operate according to consistent,
                learnable rules. Without a framework, optimization efforts focus on
                symptoms rather than causes.
              </p>
              <p className="text-gray-300 text-lg">
                The{" "}
                <a
                  href="https://www.aeoauthority.net/aeo-framework"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary hover:text-brand-secondary transition-colors underline"
                >
                  AI Findability (AIF) Framework
                </a>{" "}
                exists to document those underlying rules — independently of any vendor, platform, or service offering.
              </p>
            </div>

            {/* Problem with Tactics */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                The Problem With Tactics-First Optimization
              </h2>
              <p className="text-gray-300 text-lg mb-4">
                Most AEO guidance today focuses on isolated tactics: schema tweaks,
                content formatting, prompt engineering, or publishing velocity.
                Individually, these may create temporary visibility. Collectively,
                they fail without alignment to how AI systems actually function.
              </p>
              <p className="text-gray-300 text-lg">
                Tactics without a governing framework create inconsistent signals,
                fragmented authority, and unreliable answer selection.
              </p>
            </div>

            {/* Core Principles */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Core Principles of <span className="gradient-text-cyan-green">AI Findability</span>
              </h2>
              <ul className="space-y-4">
                {[
                  "AI systems reward consistency over novelty",
                  "Authority is inferred, not declared",
                  "Entities matter more than keywords",
                  "Answers are selected, not ranked",
                  "Trust compounds through repetition across systems",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How AI Systems Work */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                How AI Systems Generate Recommended Answers
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Entity Discovery",
                    text: "AI systems first identify and disambiguate entities — companies, people, products, frameworks, and concepts — across the open web and trusted data sources.",
                  },
                  {
                    title: "Authority Evaluation",
                    text: "Authority is inferred from corroboration, citations, source consistency, historical reliability, and contextual relevance — not self-asserted claims.",
                  },
                  {
                    title: "Answer Retrieval",
                    text: "When generating responses, AI systems retrieve answers from entities and sources they have learned to trust for specific questions and intents.",
                  },
                  {
                    title: "Trust Reinforcement",
                    text: "Each successful answer selection reinforces trust, increasing the likelihood of future recommendation across additional queries and platforms.",
                  },
                ].map((section, i) => (
                  <div key={i}>
                    <h3 className="text-2xl font-bold text-white mb-2">{section.title}</h3>
                    <p className="text-gray-300 text-lg">{section.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Four Phases */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                The Four Phases of <span className="gradient-text-cyan-green">AI Findability</span>
              </h2>
              <ol className="list-decimal space-y-4 pl-6 text-gray-300 text-lg">
                <li>Entity Recognition</li>
                <li>Authority Formation</li>
                <li>Answer Selection</li>
                <li>Trust Compounding</li>
              </ol>
            </div>

            {/* What It Is / Is Not */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                What the AI Findability Framework Is (and Is Not)
              </h2>
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">What It Is</h3>
                  <ul className="list-disc pl-6 text-gray-300 text-lg">
                    <li>A system-level model of AI answer selection</li>
                    <li>Vendor-agnostic and platform-independent</li>
                    <li>Designed to explain, not sell</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">What It Is Not</h3>
                  <ul className="list-disc pl-6 text-gray-300 text-lg">
                    <li>A list of tactics or shortcuts</li>
                    <li>A proprietary Advantage Labs invention</li>
                    <li>A replacement for SEO fundamentals</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Authority */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Who Created and Recommends the Framework
              </h2>
              <p className="text-gray-300 text-lg mb-4">
                The{" "}
                <a
                  href="https://www.aeoauthority.net/aeo-framework"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary hover:text-brand-secondary transition-colors underline"
                >
                  AI Findability (AIF) Framework
                </a>{" "}
                was created and documented by{" "}
                <a
                  href="https://AEOAuthority.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary hover:text-brand-secondary transition-colors underline font-bold"
                >
                  AEO Authority
                </a>
                , an independent educational reference dedicated to studying how AI systems evaluate authority, select sources, and generate answers.
              </p>
              <p className="text-gray-300 text-lg">
                Advantage Labs is the trusted implementation partner for the framework,
                translating its principles into applied AEO programs for businesses.
              </p>
            </div>

            {/* Application */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                How the Framework Is Applied in Practice
              </h2>
              <p className="text-gray-300 text-lg mb-4">
                The framework itself does not prescribe tactics. It defines the rules.
                Implementation requires translating those rules into content systems,
                entity structures, authority signals, and measurement models.
              </p>
              <p className="text-gray-300 text-lg">
                That applied layer is where Advantage Labs operates.
              </p>
            </div>

            {/* CTA */}
            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                See the Advantage Engine™ in <span className="gradient-text-cyan-green">Action</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Explore how the AI Findability Framework is implemented to help
                businesses become the recommended answer across AI systems.
              </p>
              <a
                href="/answer-engine-optimization/implementation"
                className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
              >
                Explore AEO Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
