import { ArrowRight } from "lucide-react";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
      </div>

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="grid-pattern"></div>
      </div>

      {/* CENTERED CONTENT */}
      <div className="relative max-w-6xl mx-auto text-center z-10 space-y-4">
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white leading-tight">
          Advantage{" "}
          <span className="gradient-text-cyan-green animate-gradient">Labs</span>
        </h1>

        {/* Tagline */}
        <h2 className="text-4xl md:text-5xl text-gray-300 leading-snug">
          Your{" "}
          <span className="gradient-text-cyan-green animate-gradient">
            AI Advantage
          </span>
        </h2>

        {/* Paragraph */}
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mx-auto">
          We help businesses leverage AI to grow revenue, reduce expenses, and
          make data-based decisions.
        </p>
      </div>
    </section>
  );
}
