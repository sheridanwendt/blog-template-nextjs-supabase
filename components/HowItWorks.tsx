import { ClipboardCheck, Cpu, Rocket } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: ClipboardCheck,
      number: "01",
      title: "Complete AI Onboarding",
      description:
        "Tell us your brand story, mission, services, colors, and tone. Our intelligent form guides you through everything we need to build your perfect system.",
      duration: "15 minutes",
      color: "#00AAFF",
    },
    {
      icon: Cpu,
      number: "02",
      title: "AI Builds Your System",
      description:
        "Advantage OS automatically creates your website, funnel pages, CRM workflows, email automations, and booking system — all integrated seamlessly.",
      duration: "2-3 days",
      color: "#00FFAA",
    },
    {
      icon: Rocket,
      number: "03",
      title: "Launch and Scale",
      description:
        "Go live with your complete business infrastructure. Start capturing leads, automating follow-ups, and growing your business on autopilot.",
      duration: "Ongoing",
      color: "#00AAFF",
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            From Chaos to Clarity in{" "}
            <span className="gradient-text-cyan-green">3 Simple Steps</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            No technical skills required. No endless setup. Just results.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-linear-to-r from-brand-primary via-brand-secondary to-brand-primary transform -translate-y-1/2 opacity-30"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCyan = step.color === "#00AAFF";
              return (
                <div key={index} className="relative">
                  <div
                    className={`bg-linear-to-br from-gray-900 to-black rounded-2xl p-8 border-2 ${
                      isCyan
                        ? "border-brand-primary/30 hover:border-brand-primary"
                        : "border-brand-secondary/30 hover:border-brand-secondary"
                    } transition-all duration-500 hover:shadow-2xl ${
                      isCyan
                        ? "hover:shadow-brand-primary/30"
                        : "hover:shadow-brand-secondary/30"
                    } relative z-10 group`}
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className={`shrink-0 w-16 h-16 ${
                          isCyan
                            ? "bg-linear-to-br from-brand-primary to-brand-primary/70"
                            : "bg-linear-to-br from-brand-secondary to-brand-secondary/70"
                        } rounded-xl flex items-center justify-center ${
                          isCyan
                            ? "shadow-xl shadow-brand-primary/40"
                            : "shadow-xl shadow-brand-secondary/40"
                        } group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="w-8 h-8 text-black" />
                      </div>
                      <div className="text-7xl font-bold text-white/5 leading-none">
                        {step.number}
                      </div>
                    </div>

                    <div
                      className={`inline-block px-3 py-1 ${
                        isCyan
                          ? "bg-brand-primary/10 border border-brand-primary/30 text-brand-primary"
                          : "bg-brand-secondary/10 border border-brand-secondary/30 text-brand-secondary"
                      } rounded-full text-sm font-bold mb-4`}
                    >
                      {step.duration}
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-20">
                      <div
                        className={`w-4 h-4 ${
                          isCyan ? "bg-brand-primary" : "bg-brand-secondary"
                        } rounded-full animate-pulse ${
                          isCyan
                            ? "shadow-lg shadow-brand-primary/50"
                            : "shadow-lg shadow-brand-secondary/50"
                        }`}
                      ></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
