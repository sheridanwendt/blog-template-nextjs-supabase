import Link from "next/link";

export default function AEOSection() {
  return (
    <section className="relative bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 py-20 px-4 md:px-12 rounded-2xl my-12 backdrop-blur-md border border-brand-primary/20">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white gradient-text-cyan-green mb-4">
          Answer Engine Optimization (AEO)
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-8">
          Unlock how AI systems see your business and discover actionable insights to attract more AI-driven buyers. Book your discovery session today.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <Link
            href="/ai-visibility-analyzer"
            className="px-6 py-3 bg-linear-to-r from-brand-primary to-brand-secondary text-black font-bold rounded-lg shadow-lg hover:scale-105 transition-transform"
          >
            Analyze My Site
          </Link>
          <Link
            href="/answer-engine-optimization/ai-visibility-review"
            className="px-6 py-3 border border-brand-primary text-white font-bold rounded-lg hover:bg-brand-primary/20 transition-colors"
          >
            Learn More About AEO
          </Link>
        </div>
      </div>
    </section>
  );
}
