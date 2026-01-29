import { X, ArrowRight, Check } from "lucide-react";

export default function Transformation() {
  const before = [
    "Juggling 5+ disconnected tools",
    "Losing leads through the cracks",
    "Spending hours on manual follow-ups",
    "Paying for multiple subscriptions",
    "Website and CRM don't communicate",
    "No clear picture of your pipeline",
  ];

  const after = [
    "One unified business operating system",
    "Every lead captured and nurtured automatically",
    "AI-powered workflows handle everything",
    "Single platform, single payment",
    "Complete integration out of the box",
    "Real-time insights and dashboards",
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The <span className="gradient-text-cyan-green">Transformation</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what happens when you move from scattered chaos to streamlined
            automation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 text-sm font-bold mb-4">
              BEFORE: The Struggle
            </div>
            {before.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/20 rounded-lg hover:bg-red-500/10 transition-colors duration-300"
              >
                <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-brand-primary to-brand-secondary rounded-full filter blur-3xl opacity-40 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-linear-to-br from-brand-primary to-brand-secondary rounded-full flex items-center justify-center shadow-2xl shadow-brand-primary/50">
                <ArrowRight className="w-16 h-16 text-black" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="inline-block px-4 py-2 bg-brand-secondary/10 border border-brand-secondary/30 rounded-full text-brand-secondary text-sm font-bold mb-4">
              AFTER: The Advantage
            </div>
            {after.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-brand-secondary/5 border border-brand-secondary/20 rounded-lg hover:bg-brand-secondary/10 hover:border-brand-secondary/40 transition-all duration-300"
              >
                <Check className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 rounded-2xl border-2 border-brand-primary/30 backdrop-blur-sm glow-cyan">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-2xl text-white font-medium mb-4">
              "Imagine waking up to new leads in your pipeline, follow-ups
              handled automatically, and clients booking calls while you sleep."
            </p>
            <p className="text-lg text-gray-400">
              That's what happens when your business runs on Advantage OS.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
