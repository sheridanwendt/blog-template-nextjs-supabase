"use client";
import { Play, FileText } from "lucide-react";
import { useState } from "react";

export default function VSLSection() {
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <section id="vsl-section" className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-linear-to-b from-black via-brand-primary/5 to-black"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            See <span className="gradient-text-cyan-green">Advantage OS</span>{" "}
            in Action
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Watch how we transform chaos into clarity in just 2 minutes
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-brand-primary/30 glow-cyan-strong mb-8">
          <div className="aspect-video bg-linear-to-br from-gray-900 to-black flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-linear-to-br from-brand-primary/10 to-brand-secondary/10"></div>

            <div className="relative z-10 text-center p-8">
              <div className="w-24 h-24 bg-linear-to-br from-brand-primary to-brand-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-brand-primary/50 group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                <Play className="w-12 h-12 text-black ml-1" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Full VSL Coming Soon
              </h3>
              <p className="text-gray-400 max-w-xl mx-auto">
                Our complete video sales letter is in production. In the
                meantime, read the full script below or book your free strategy
                call to get a personalized demo.
              </p>
            </div>

            <div className="absolute inset-0 border-4 border-transparent group-hover:border-brand-primary/50 transition-all duration-300 pointer-events-none"></div>
          </div>
        </div>

        <div className="text-center mb-8">
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-primary/10 border border-brand-primary/30 rounded-lg text-brand-primary font-semibold hover:bg-brand-primary/20 hover:border-brand-primary transition-all duration-300"
          >
            <FileText className="w-5 h-5" />
            {showTranscript ? "Hide" : "Read"} Full VSL Script
          </button>
        </div>

        {showTranscript && (
          <div className="bg-linear-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-brand-primary/20 p-8 md:p-12 space-y-6 text-gray-300 leading-relaxed animate-fadeIn">
            <div className="space-y-4">
              <p className="text-brand-secondary font-semibold text-sm uppercase tracking-wider">
                [Opening Scene]
              </p>
              <p className="text-lg">
                Running a business today feels like managing a hundred apps that
                never talk to each other. One tool for your website, another for
                your CRM, one more for email — and somehow… nothing connects.
                It's messy. It's frustrating. And it's costing you time and
                leads.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-brand-secondary font-semibold text-sm uppercase tracking-wider">
                [The Solution]
              </p>
              <p className="text-lg">
                That's why we built{" "}
                <span className="text-brand-primary font-bold">
                  Advantage OS
                </span>{" "}
                — your all-in-one business operating system that turns chaos
                into clarity.
              </p>
              <p className="text-lg">
                With Advantage OS, you don't just get tools — you get an entire
                business infrastructure, built for you, powered by AI, and
                running on autopilot.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-brand-secondary font-semibold text-sm uppercase tracking-wider">
                [How It Works]
              </p>
              <p className="text-lg">
                <span className="text-brand-primary font-bold">✓ Step 1</span> —
                Complete a quick AI-powered onboarding form. Tell us about your
                brand, mission, and offers — and let AI handle the rest.
              </p>
              <p className="text-lg">
                <span className="text-brand-primary font-bold">✓ Step 2</span> —
                Advantage OS automatically builds your website, funnel, and CRM.
                Lead capture, booking calendars, automations, follow-ups — all
                on a single pange of glass.
              </p>
              <p className="text-lg">
                <span className="text-brand-primary font-bold">✓ Step 3</span> —
                Launch and grow. Your business runs smoothly. Leads come in,
                automations engage them, and clients book while you sleep.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-brand-secondary font-semibold text-sm uppercase tracking-wider">
                [The Transformation]
              </p>
              <p className="text-lg">
                The days of duct-taping five different systems together are
                over. Advantage OS gives you one unified system — website, CRM,
                automations, and analytics — all done-for-you.
              </p>
              <p className="text-lg font-semibold text-white">
                Imagine waking up to new leads, booked calls, and automated
                follow-ups — without lifting a finger. That's what happens when
                your business runs on Advantage OS.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-brand-primary/20">
              <p className="text-brand-secondary font-semibold text-sm uppercase tracking-wider">
                [The Close]
              </p>
              <p className="text-lg">
                You've worked hard to build your business. Now let automation
                and AI take it from here.
              </p>
              <p className="text-xl text-brand-primary font-bold">
                👉 Book your Free Automation Strategy Call today, and see how
                Advantage OS can launch your business on autopilot.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
