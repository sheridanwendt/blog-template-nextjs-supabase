import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  const benefits = [
    "Free 30-minute automation strategy session",
    "Personalized Advantage OS demo",
    "Custom roadmap for your business",
    "No obligation, just insights",
  ];

  return (
    <section id="cta-section" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="bg-linear-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl border-2 border-brand-primary/30 overflow-hidden shadow-2xl glow-cyan-strong">
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
            <img
              src="/logo.webp"
              alt="Advantage Labs Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="p-8 md:p-12 lg:p-16 relative z-10">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 border border-brand-primary/30 rounded-full mb-6">
                <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></span>
                <span className="text-brand-primary text-sm font-bold tracking-wide">
                  LIMITED AVAILABILITY
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Ready to Put Your Business
                <br />
                <span className="gradient-text-cyan-green">On Autopilot?</span>
              </h2>

              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                You've worked hard to build your business. Now it's time to let
                AI and automation do the heavy lifting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-brand-secondary/5 rounded-lg border border-brand-secondary/20 hover:bg-brand-secondary/10 hover:border-brand-secondary/40 transition-all duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-brand-secondary shrink-0" />
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href={" /strategy-session"}
                target="_blank"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-xl font-bold text-xl shadow-2xl shadow-brand-primary/40 hover:shadow-brand-primary/60 transition-all duration-300 hover:scale-105 glow-button-strong"
              >
                <Calendar className="w-6 h-6" />
                Book Your Free Strategy Call
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>

              <p className="text-gray-500 text-sm mt-6">
                No credit card required. Takes less than 60 seconds to schedule.
              </p>
            </div>
          </div>

          <div className="bg-linear-to-r from-brand-primary/20 via-brand-secondary/20 to-brand-primary/20 border-t-2 border-brand-primary/30 px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <div>
                <div className="text-3xl font-bold text-white mb-1">1,247+</div>
                <div className="text-gray-400">Entrepreneurs automated</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-brand-primary/30"></div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">
                  20+ Hours
                </div>
                <div className="text-gray-400">Saved weekly per user</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-brand-primary/30"></div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">
                  3-5 Days
                </div>
                <div className="text-gray-400">From start to launch</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 italic text-lg max-w-3xl mx-auto">
            "The days of duct-taping five different systems together are over.
            With Advantage OS, you get one integrated platform — website, CRM,
            funnels, automations — all synced, all done-for-you."
          </p>
        </div>
      </div>
    </section>
  );
}
