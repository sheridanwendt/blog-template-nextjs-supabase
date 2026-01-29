import {
  Workflow,
  Database,
  TrendingUp,
  MessageSquare,
  Globe,
  Target,
} from "lucide-react";
import Link from "next/link";

export default function Solutions() {
  const solutions = [
    {
      icon: MessageSquare,
      title: "AI Receptionists",
      description:
        "Your 24/7 receptionist  books appointments, answers questions about your business, and captures every lead — for a fraction of the cost of a full-time hire.",
      link: "/ai-receptionist",
    },
    {
      icon: Workflow,
      title: "Workflow Design & Integration",
      description:
        "Streamline your operations with custom AI-powered workflows that integrate seamlessly with your existing systems.",
    },
    {
      icon: Database,
      title: "CRM & Funnel Automation",
      description:
        "Automate your customer relationships and sales funnels to maximize conversions and reduce manual work.",
    },
    {
      icon: TrendingUp,
      title: "Lead Generation",
      description:
        "Generate high-quality leads automatically with AI-driven strategies that scale with your business.",
    },
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Modern, responsive websites built with cutting-edge technology and optimized for conversions.",
    },
    {
      icon: Target,
      title: "Business Strategy",
      description:
        "Strategic AI consulting to help you identify opportunities and implement winning solutions.",
    },
  ];

  return (
    <section id="solutions" className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Advantage <span className="gradient-text-cyan-green">Labs</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive AI services designed to transform your business
            operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const CardContent = (
              <>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-linear-to-br from-brand-primary/20 to-brand-secondary/20 rounded-lg group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-brand-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                  {solution.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {solution.description}
                </p>
              </>
            );

            if (solution.link) {
              return (
                <Link
                  key={index}
                  href={solution.link}
                  className="group p-8 bg-linear-to-br from-brand-primary/5 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/20 hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300 block cursor-pointer"
                >
                  {CardContent}
                </Link>
              );
            }

            return (
              <div
                key={index}
                className="group p-8 bg-linear-to-br from-brand-primary/5 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/20 hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300"
              >
                {CardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
