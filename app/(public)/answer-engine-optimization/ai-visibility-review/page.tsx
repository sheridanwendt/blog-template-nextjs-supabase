// app/answer-engine-optimization/ai-visibility-review/page.tsx

import BookingModal from "@/components/booking-modal";
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Visibility Review | Assess Your Brand's AI Presence",
  description:
    "Understand your brand's AI visibility and see how it is recognized, trusted, and selected by AI systems like ChatGPT, Gemini, Perplexity, and AI Overviews.",
};

export default function AiVisibilityReviewPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern"></div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none space-y-16">

          {/* HERO + VIDEO ABOVE THE FOLD */}
          <section className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              What if your business was being{" "}
              <span className="gradient-text-cyan-green">recommended by ChatGPT?</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12">
              AI answer engines are already deciding who gets recommended.
              <br className="hidden md:block" />
              We make sure it's <span className="text-white font-semibold">you</span>.
            </p>

            {/* VIDEO */}
            <div className="mb-12 rounded-2xl overflow-hidden border border-brand-primary/30 glow-cyan">
              <video
                controls
                className="w-full"
                poster="https://storage.googleapis.com/msgsndr/akGNw8rBsqflOlqm8EkB/media/692c7c6896dd5b45e00581e7.png"
              >
                <source
                  src="https://storage.googleapis.com/msgsndr/akGNw8r5f7cbcea87d41e68.mp4"
                  type="video/mp4"
                />
              </video>
            </div>

            {/* TOP CTA */}
            <div className="text-center mb-16">
              <BookingModal />
            </div>
          </section>

          {/* PROBLEM */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why AI Visibility Matters
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              Search isn't just about rankings anymore. AI systems like ChatGPT, Google AI Overviews, Gemini, Perplexity, and voice assistants are increasingly the first place people go when deciding who to trust, hire, or buy from.
            </p>
            <p className="text-gray-300 text-lg mb-4">
              These systems don't show ten blue links. They make <strong>recommendations</strong>.
            </p>
            <p className="text-xl font-semibold text-white">
              If AI doesn't clearly understand your business, it can't recommend you — even if you rank #1.
            </p>
          </section>

          {/* WHAT IS AEO */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              What Is Answer Engine Optimization (AEO)
            </h2>
            <p className="text-gray-300 text-lg mb-6">
              AEO is how you engineer your brand to be clearly understood, trusted, and selected by AI-powered answer engines.
            </p>
            <p className="text-gray-300 text-lg mb-6">
              Unlike traditional SEO, which focuses on traffic and rankings, AEO focuses on <strong>selection</strong>.
            </p>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">How AI systems understand and describe your business</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">Whether your authority signals are trusted</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-6 h-6 text-brand-secondary shrink-0 mt-1" />
                <span className="text-gray-300 text-lg">If your business is chosen as the recommended solution</span>
              </li>
            </ul>
            <p className="text-xl text-white font-semibold mt-6">
              AI only recommends businesses it can confidently explain.
            </p>
          </section>

          {/* PROCESS */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center gradient-text-cyan-green">
            Our AEO Process
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12">
            We don't guess. We engineer visibility.
          </p>

          <div className="space-y-8 mb-16">
            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">1. AI Visibility Audit</h3>
              <p className="text-gray-300 text-lg">
                We uncover exactly how AI systems currently describe — or misrepresent — your business, including who they recommend instead.
              </p>
            </div>

            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">2. Authority Blueprint</h3>
              <p className="text-gray-300 text-lg">
                We define the precise signals AI needs to confidently recommend your business as the best answer.
              </p>
            </div>

            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">3. Implementation & Optimization</h3>
              <p className="text-gray-300 text-lg">
                We implement structured content, entity signals, schema, and authority assets across your digital footprint.
              </p>
            </div>

            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">4. Continuous Monitoring</h3>
              <p className="text-gray-300 text-lg">
                As AI models evolve, we ensure your recommendation position doesn't disappear overnight.
              </p>
            </div>
          </div>

          {/* WHY */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 gradient-text-cyan-green">
              Why Advantage Labs
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              Most agencies are still optimizing for clicks. We optimize for answers.
            </p>
            <p className="text-gray-300 text-lg mb-4">
              Advantage Labs specializes exclusively in how modern AI systems interpret, trust, and recommend businesses.
            </p>
            <p className="text-xl font-semibold text-white">
              Once AI understands and trusts your business, every answer reinforces your authority.
            </p>
          </section>

          {/* BOTTOM CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your{" "}
              <span className="gradient-text-cyan-green">AI Visibility Review</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              See exactly how AI systems describe your business — and who they recommend instead.
            </p>
            <BookingModal />
          </section>
          </div>
        </div>
      </main>
    </div>
  );
}
