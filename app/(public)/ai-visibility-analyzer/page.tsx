import type { Metadata } from "next";
import WebsiteAnalyzerInline from "@/components/WebsiteAnalyzerInline";

export const metadata: Metadata = {
  title: "AI Visibility Analyzer | Check Your Site",
  description:
    "Instantly see metrics about how AI systems recognize and interpret your website. Get a quick snapshot of your site's visibility and structured data readiness.",
};

export default function AiVisibilityAnalyzerPage() {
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight gradient-text-cyan-green">
              AI Visibility Analyzer
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Instantly see metrics about how AI systems interpret your website. 
              Get a quick snapshot of structured data, entity clarity, and visibility readiness.
            </p>
          </section>

          {/* ANALYZER WIDGET */}
          <WebsiteAnalyzerInline />

          {/* EXPLANATION SECTIONS */}
          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white gradient-text-cyan-green">
              What the Analyzer Shows
            </h2>
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              <ul className="list-disc list-inside text-gray-300 space-y-2 flex-1">
                <li>Your overall Domain Authority Rating</li>
                <li>Which organic keywords your site is ranking for</li>
                <li>How many visitors per month your site is receiving</li>
                <li>Which of your competitors are ranking for similar keywords</li>
                <li>and more</li>
              </ul>
              <div className="flex-shrink-0 md:w-1/2">
                <img
                  src="https://storage.googleapis.com/msgsndr/akGNw8rBsqflOlqm8EkB/media/697ad5f3e1783c3f613dee17.jpg"
                  alt="AI Visibility Analyzer Dashboard Preview"
                  className="w-full rounded-lg border border-brand-primary/20"
                />
              </div>
            </div>
          </section>

          <section className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white gradient-text-cyan-green">
              Why This Matters
            </h2>
            <p className="text-gray-300 text-lg">
              AI systems like ChatGPT, Gemini, Perplexity, and AI Overviews rely on structured information and clarity to interpret and recommend your brand. 
              The analyzer gives a quick look at how well your site communicates these signals.
            </p>
            <p className="text-gray-300 text-lg">
              To unlock full Advantage Engine™ insights and AEO strategies, you’ll need to book a call after reviewing your results.
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-brand-primary/30 pt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 gradient-text-cyan-green">
              Take the Next Step
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              After analyzing your site, see how to translate insights into AI answer selection and authority with an Advantage Engine™ call.
            </p>
            <a
              href="/answer-engine-optimization/ai-visibility-review"
              className="inline-block rounded-lg bg-linear-to-r from-brand-primary to-brand-secondary px-6 py-3 font-bold text-black hover:opacity-90 transition"
            >
              Book Your AI Visibility Review
            </a>
          </section>
          </div>
        </div>
      </main>
    </div>
  );
}
