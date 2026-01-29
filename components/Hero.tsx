import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
      </div>

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="grid-pattern"></div>
      </div>

      <div className="relative max-w-6xl mx-auto text-center z-10">
        <div className="mb-12 flex justify-center">
          <img
            src="/advantage-ai-logo-text-horizontal.webp"
            alt="Advantage Labs"
            className="h-16 md:h-20 drop-shadow-[0_0_30px_rgba(0,170,255,0.5)]"
          />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 border border-brand-primary/30 rounded-full mb-8 backdrop-blur-sm glow-cyan">
          <Sparkles className="w-4 h-4 text-brand-primary animate-pulse" />
          <span className="text-brand-primary text-sm font-medium tracking-wide">
            AI-POWERED BUSINESS AUTOMATION
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Your Entire Business.
          <br />
          <span className="gradient-text-cyan-green animate-gradient">
            Automated.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Launch your website, funnel, CRM, and client workflows in days —
          powered by Advantage Labs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <Link
            href="#cta-section"
            className="group px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-2 hover:scale-105 glow-button"
          >
            Book Your Free Strategy Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="#vsl-section"
            className="group px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-lg font-semibold text-lg border-2 border-brand-primary/50 hover:bg-brand-primary/10 hover:border-brand-primary transition-all duration-300 flex items-center gap-2 hover:scale-105"
          >
            Watch the Demo
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-linear-to-br from-brand-primary/5 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/20 hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300 group">
            <div className="text-3xl font-bold text-brand-primary mb-2 group-hover:scale-110 transition-transform">
              Launch Fast
            </div>
            <p className="text-gray-300">
              Your entire digital presence — website, funnel, CRM — built in
              days, not months.
            </p>
          </div>

          <div className="p-6 bg-linear-to-br from-brand-secondary/5 to-transparent backdrop-blur-sm rounded-xl border border-brand-secondary/20 hover:border-brand-secondary/50 hover:bg-brand-secondary/10 transition-all duration-300 group">
            <div className="text-3xl font-bold text-brand-secondary mb-2 group-hover:scale-110 transition-transform">
              Automate Growth
            </div>
            <p className="text-gray-300">
              Capture, nurture, and convert leads automatically with AI
              workflows.
            </p>
          </div>

          <div className="p-6 bg-linear-to-br from-brand-primary/5 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/20 hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300 group">
            <div className="text-3xl font-bold text-brand-primary mb-2 group-hover:scale-110 transition-transform">
              All-in-One
            </div>
            <p className="text-gray-300">
              One system, one login, zero headaches.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
