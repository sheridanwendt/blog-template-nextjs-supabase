import { ArrowRight, Sparkles } from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="relative py-20 px-4">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse"></div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div className="p-12 md:p-16 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-2xl border border-brand-primary/30 glow-cyan-strong text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 border border-brand-primary/30 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-brand-primary animate-pulse" />
            <span className="text-brand-primary text-sm font-medium tracking-wide">
              START YOUR AI JOURNEY
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to gain your{" "}
            <span className="gradient-text-cyan-green">AI Advantage</span>?
          </h2>

          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Schedule a free strategy call and discover how AI can transform your
            business operations, reduce costs, and accelerate growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href=" /strategy-session"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-2 hover:scale-105 glow-button-strong"
            >
              Book Your Free Strategy Call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <p className="text-gray-500 text-sm mt-8">
            No obligation. No pressure. Just expert guidance tailored to your
            business.
          </p>
        </div>
      </div>
    </section>
  );
}
