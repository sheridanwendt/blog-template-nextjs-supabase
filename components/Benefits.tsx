import { Zap, Target, Sparkles, LineChart, Clock, Shield } from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: "Lightning-Fast Setup",
      description:
        "From signup to launch in days. Our AI-powered onboarding collects your brand details and builds everything automatically.",
      color: "#00AAFF",
    },
    {
      icon: Target,
      title: "Smart Lead Capture",
      description:
        "Every visitor tracked, every lead captured. Automated forms, booking calendars, and follow-up sequences work 24/7.",
      color: "#00FFAA",
    },
    {
      icon: Sparkles,
      title: "AI-Generated Assets",
      description:
        "Your website, funnel pages, email sequences, and more — all created by AI based on your unique brand story.",
      color: "#00AAFF",
    },
    {
      icon: LineChart,
      title: "Growth on Autopilot",
      description:
        "Nurture leads, book appointments, and close deals while you focus on what you do best — serving your clients.",
      color: "#00FFAA",
    },
    {
      icon: Clock,
      title: "Save 20+ Hours Weekly",
      description:
        "Stop juggling five different platforms. One integrated system handles everything from lead to customer.",
      color: "#00AAFF",
    },
    {
      icon: Shield,
      title: "Enterprise-Grade Platform",
      description:
        "Built on the same back-end trusted by thousands of agencies. Secure, reliable, and scalable as you grow.",
      color: "#00FFAA",
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-brand-primary/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to{" "}
            <span className="gradient-text-cyan-green">
              Scale Your Business
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Stop piecing together disconnected tools. Get a complete business
            operating system built for growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isCyan = benefit.color === "#00AAFF";
            return (
              <div
                key={index}
                className={`group p-8 bg-linear-to-br ${
                  isCyan ? "from-brand-primary/5" : "from-brand-secondary/5"
                } to-transparent backdrop-blur-sm rounded-2xl border ${
                  isCyan
                    ? "border-brand-primary/20 hover:border-brand-primary/60"
                    : "border-brand-secondary/20 hover:border-brand-secondary/60"
                } transition-all duration-500 hover:shadow-xl ${
                  isCyan
                    ? "hover:shadow-brand-primary/20"
                    : "hover:shadow-brand-secondary/20"
                } hover:-translate-y-2`}
              >
                <div
                  className={`w-14 h-14 ${
                    isCyan
                      ? "bg-linear-to-br from-brand-primary to-brand-primary/70"
                      : "bg-linear-to-br from-brand-secondary to-brand-secondary/70"
                  } rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${
                    isCyan
                      ? "shadow-lg shadow-brand-primary/30"
                      : "shadow-lg shadow-brand-secondary/30"
                  }`}
                >
                  <Icon className="w-7 h-7 text-black" />
                </div>
                <h3
                  className={`text-xl font-bold ${
                    isCyan ? "text-brand-primary" : "text-brand-secondary"
                  } mb-3 group-hover:scale-105 transition-transform`}
                >
                  {benefit.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
