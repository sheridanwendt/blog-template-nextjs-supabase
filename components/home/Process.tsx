import { Search, Lightbulb, Rocket, TrendingUp } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Discover & Align",
      description: "We listen, map your needs, and align on goals quickly.",
    },
    {
      number: "02",
      icon: Lightbulb,
      title: "Design & Advise",
      description:
        "We craft scalable solutions and advise on the smartest path forward.",
    },
    {
      number: "03",
      icon: Rocket,
      title: "Build & Deliver",
      description:
        "We implement, test, and deliver — so you stay focused on growth.",
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "Support & Scale",
      description:
        "We iterate, refine, and scale with you as your business evolves.",
    },
  ];

  return (
    <section id="process" className="relative py-20 px-4">
      <div className="absolute inset-0 opacity-30">
        <div className="grid-pattern"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-text-cyan-green">Process</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A proven approach to delivering AI solutions that drive results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="group relative">
                <div className="absolute top-0 left-0 text-8xl font-bold text-brand-primary/5 -z-10">
                  {step.number}
                </div>

                <div className="h-full p-8 bg-linear-to-br from-brand-primary/5 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/20 hover:border-brand-secondary/50 hover:bg-brand-primary/10 transition-all duration-300">
                  <div className="mb-6">
                    <div className="inline-flex p-4 bg-linear-to-br from-brand-primary/20 to-brand-secondary/20 rounded-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-brand-primary" />
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-brand-primary mb-2">
                    {step.number}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-secondary transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
