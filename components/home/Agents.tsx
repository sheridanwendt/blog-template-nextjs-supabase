import { Users, Clock, DollarSign, Zap } from "lucide-react";

export default function Agents() {
  const benefits = [
    {
      icon: Users,
      text: "Super smart digital employees",
    },
    {
      icon: Clock,
      text: "Work 24/7 without breaks",
    },
    {
      icon: DollarSign,
      text: "Pennies on the dollar cost",
    },
    {
      icon: Zap,
      text: "Instant scalability",
    },
  ];

  return (
    <section id="agents" className="relative py-20 px-4">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
        <div className="absolute top-1/2 right-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Recruit a{" "}
              <span className="gradient-text-cyan-green">
                Digital Workforce
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Automate your core business processes without the cost of human
              employees.
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Think of AI Agents as digital employees that are super smart,
              never sleep, never call in sick, and work for pennies on the
              dollar. They handle repetitive tasks, customer interactions, data
              processing, and much more — allowing your team to focus on
              high-value strategic work.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-linear-to-br from-brand-primary/5 to-transparent backdrop-blur-sm rounded-lg border border-brand-primary/20 hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5 text-brand-primary shrink-0" />
                    <span className="text-gray-300 font-medium">
                      {benefit.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <a
              href=" /strategy-session"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 hover:scale-105 glow-button"
            >
              Learn More About AI Agents
            </a>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-brand-primary/20 to-brand-secondary/20 rounded-2xl blur-2xl"></div>
            <div className="relative p-8 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-2xl border border-brand-primary/30 glow-cyan">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-black/30 rounded-lg">
                  <div className="w-3 h-3 bg-brand-secondary rounded-full mt-2 shrink-0 animate-pulse"></div>
                  <div>
                    <div className="text-sm text-brand-secondary font-semibold mb-1">
                      Customer Support Agent
                    </div>
                    <div className="text-gray-400 text-sm">
                      Handling 47 conversations simultaneously
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-black/30 rounded-lg">
                  <div className="w-3 h-3 bg-brand-secondary rounded-full mt-2 shrink-0 animate-pulse delay-1000"></div>
                  <div>
                    <div className="text-sm text-brand-secondary font-semibold mb-1">
                      Lead Qualification Agent
                    </div>
                    <div className="text-gray-400 text-sm">
                      Processing 213 leads this hour
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-black/30 rounded-lg">
                  <div className="w-3 h-3 bg-brand-secondary rounded-full mt-2 shrink-0 animate-pulse"></div>
                  <div>
                    <div className="text-sm text-brand-secondary font-semibold mb-1">
                      Data Processing Agent
                    </div>
                    <div className="text-gray-400 text-sm">
                      Analyzing 1,429 records per minute
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-black/30 rounded-lg">
                  <div className="w-3 h-3 bg-brand-secondary rounded-full mt-2 shrink-0 animate-pulse delay-1000"></div>
                  <div>
                    <div className="text-sm text-brand-secondary font-semibold mb-1">
                      Marketing Automation Agent
                    </div>
                    <div className="text-gray-400 text-sm">
                      Campaign performance optimized by 34%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
