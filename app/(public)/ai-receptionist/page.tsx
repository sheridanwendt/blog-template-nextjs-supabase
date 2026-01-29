import {
  Phone,
  Clock,
  DollarSign,
  Sparkles,
  CheckCircle,
  Calendar,
  MessageSquare,
  Users,
  Star,
  TrendingUp,
  Award,
  Zap,
  Headphones,
  Target,
  Bot,
  Heart,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";

export function generateMetadata() {
  const title =
    "AI Receptionist - 24/7 Phone Answering & Appointment Booking | Advantage Labs AI";
  const description =
    "Never miss another call with our AI Receptionist. Answers calls 24/7, books appointments, qualifies leads, and handles FAQs. Save £40k-£60k/year vs hiring staff.";
  const imageUrl = `/api/og?headline=Never Miss Another Call. Never Lose Another Customer.&subheadline=Your 24/7 receptionist that books appointments, answers questions, and captures every lead — for a fraction of the cost of a full-time hire.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/ai-receptionist`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],

      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@AdvantageAILabs",
      creator: "@AdvantageAILabs",
      title,
      description,
      images: [imageUrl],
    },
  };
}
export default function AIReceptionist() {
  return (
    <>
      <div className="min-h-screen bg-black">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-32">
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
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-linear-to-r from-brand-primary/20 to-brand-secondary/20 rounded-full border border-brand-primary/50">
              <Sparkles className="w-5 h-5 text-brand-secondary" />
              <span className="text-brand-secondary font-semibold">
                AI Receptionist
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Never Miss Another Call.
              <br />
              <span className="gradient-text-cyan-green animate-gradient">
                Never Lose Another Customer.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Your 24/7 receptionist that books appointments, answers questions,
              and captures every lead — for a fraction of the cost of a
              full-time hire.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/strategy-session"
                className="group px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-2 hover:scale-105 glow-button"
              >
                Book Your Demo
                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Link>

              <Link
                href="/strategy-session"
                className="group px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-lg font-semibold text-lg border-2 border-brand-primary/50 hover:bg-brand-primary/10 hover:border-brand-primary transition-all duration-300 flex items-center gap-2 hover:scale-105"
              >
                Try It Out (Coming Soon)
                <Zap className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-4">
                <Phone className="w-8 h-8 text-red-500" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Every Missed Call Is{" "}
                  <span className="text-red-500">Lost Revenue</span>
                </h2>
              </div>

              <p className="text-xl text-gray-300 max-w-3xl mx-auto mt-6">
                If your business can't answer every call, you're leaving money
                on the table.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                { icon: Users, text: "Staff are too busy to answer the phone" },
                { icon: Clock, text: "Calls come in after hours" },
                { icon: TrendingUp, text: "Receptionists get overwhelmed" },
                { icon: MessageSquare, text: "Leads slip away" },
                { icon: DollarSign, text: "Customers go to competitors" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-6 bg-linear-to-br from-red-500/10 to-transparent backdrop-blur-sm rounded-xl border border-red-500/30"
                >
                  <item.icon className="w-6 h-6 text-red-400 shrink-0 mt-1" />
                  <p className="text-gray-300">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold text-white mb-4">
                Your AI Receptionist solves all of this —{" "}
                <span className="gradient-text-cyan-green">instantly</span>.
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Meet Your{" "}
                <span className="gradient-text-cyan-green animate-gradient">
                  24/7 AI Receptionist
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A fully trained, always-on, brand-aligned receptionist that
                handles everything
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Phone, text: "Answers every call instantly" },
                {
                  icon: Calendar,
                  text: "Books appointments into your calendar",
                },
                {
                  icon: MessageSquare,
                  text: "Handles FAQs & customer questions",
                },
                {
                  icon: Zap,
                  text: "Sends follow-up messages to missed callers",
                },
                { icon: Users, text: "Qualifies & routes leads" },
                { icon: Clock, text: "Works evenings, weekends & holidays" },
                {
                  icon: Award,
                  text: "Sounds professional, natural, and human",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-4 p-6 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="p-3 bg-linear-to-br from-brand-primary to-brand-secondary rounded-lg">
                    <feature.icon className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold">{feature.text}</p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-brand-secondary shrink-0" />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-2xl font-bold text-white">
                No sick days. No breaks.{" "}
                <span className="gradient-text-cyan-green">
                  No missed opportunities.
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Why Businesses{" "}
                <span className="gradient-text-cyan-green">Love It</span>
              </h2>
            </div>

            <div className="space-y-8">
              {[
                {
                  icon: TrendingUp,
                  title: "Capture Every Opportunity",
                  description:
                    "Stop letting calls go to voicemail. Your AI Receptionist responds instantly — every time.",
                },
                {
                  icon: DollarSign,
                  title: "Save £40k–£60k/Year",
                  description:
                    "Get better coverage than a full-time receptionist for a small monthly fee.",
                },
                {
                  icon: Clock,
                  title: "Works 24/7 Without Fail",
                  description:
                    "Nights, weekends, holidays — even during your busiest hours.",
                },
                {
                  icon: Calendar,
                  title: "Boost Bookings & Sales",
                  description:
                    'If someone hangs up, it texts them immediately: "Sorry we missed your call — how can we help?" Follow-up = more bookings.',
                },
                {
                  icon: Award,
                  title: "Professional & Personalized",
                  description:
                    "Everything is tailored to your business: Scripts, greetings, FAQs, tone, scheduling rules — all 100% customized.",
                },
              ].map((benefit, i) => (
                <div
                  key={i}
                  className="flex items-start gap-6 p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 glow-cyan"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-linear-to-br from-brand-primary to-brand-secondary rounded-xl shrink-0">
                    <Star className="w-8 h-8 text-black fill-black" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <benefit.icon className="w-6 h-6 text-brand-primary" />
                      <h3 className="text-2xl font-bold text-white">
                        {i + 1}. {benefit.title}
                      </h3>
                    </div>
                    <p className="text-lg text-gray-300 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Popular{" "}
                <span className="gradient-text-cyan-green">Use Cases</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                See how businesses are using AI Receptionists to transform their
                operations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
              {[
                {
                  icon: Headphones,
                  title: "Customer Support",
                  subtitle: "Built with Assistants",
                  description:
                    "Automate inbound support calls with agents that can access your knowledge base and escalate to humans when needed.",
                },
                {
                  icon: Target,
                  title: "Sales & Lead Qualification",
                  subtitle: "Built with Assistants",
                  description:
                    "Make outbound sales calls, qualify leads, and schedule appointments with sophisticated branching logic.",
                },
                {
                  icon: Calendar,
                  title: "Appointment Scheduling",
                  subtitle: "Built with Assistants",
                  description:
                    "Handle booking requests, check availability, and confirm appointments with conditional routing.",
                },
                {
                  icon: Heart,
                  title: "Medical Triage & Scheduling",
                  subtitle: "Built with Squads",
                  description:
                    "Emergency routing and appointment scheduling for healthcare.",
                },
                {
                  icon: ShoppingCart,
                  title: "E-commerce Order Management",
                  subtitle: "Built with Squads",
                  description:
                    "Order tracking, returns, and customer support workflows.",
                },
              ].map((useCase, i) => (
                <div
                  key={i}
                  className="group p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 hover:scale-105 glow-cyan"
                >
                  <div className="flex items-start gap-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-linear-to-br from-brand-primary to-brand-secondary rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                      <useCase.icon className="w-8 h-8 text-black" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                        {useCase.title}
                      </h3>
                      <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-brand-primary/20 rounded-full border border-brand-primary/40">
                        <Bot className="w-4 h-4 text-brand-secondary" />
                        <span className="text-sm text-brand-secondary font-medium">
                          {useCase.subtitle}
                        </span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        {useCase.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Perfect for{" "}
                <span className="gradient-text-cyan-green">Any Business</span>{" "}
                That Takes Calls
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                If your business schedules appointments or answers questions
                over the phone, this is built for you
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  category: "Local Service Businesses",
                  businesses: [
                    "Salons & Spas",
                    "Cleaning Services",
                    "Auto Repair Shops",
                    "Gyms & Fitness Studios",
                  ],
                },
                {
                  category: "Medical & Wellness",
                  businesses: [
                    "Chiropractors",
                    "Dental & Medical Offices",
                    "Veterinary Clinics",
                  ],
                },
                {
                  category: "Professional Services",
                  businesses: [
                    "Law Firms",
                    "Agencies",
                    "Real Estate Agents",
                    "Photographers",
                    "Tutors",
                  ],
                },
                {
                  category: "Hospitality & Retail",
                  businesses: [
                    "Restaurants",
                    "Hotels & Airbnb Hosts",
                    "E-commerce Brands",
                  ],
                },
              ].map((group, i) => (
                <div
                  key={i}
                  className="p-8 bg-linear-to-br from-brand-primary/10 to-transparent backdrop-blur-sm rounded-2xl border border-brand-primary/30"
                >
                  <h3 className="text-xl font-bold text-white mb-6 gradient-text-cyan-green">
                    {group.category}
                  </h3>
                  <ul className="space-y-3">
                    {group.businesses.map((business, j) => (
                      <li
                        key={j}
                        className="flex items-center gap-3 text-gray-300"
                      >
                        <CheckCircle className="w-5 h-5 text-brand-secondary shrink-0" />
                        <span>{business}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-2xl font-bold text-white">
                If you take calls, this pays for itself —{" "}
                <span className="gradient-text-cyan-green">
                  usually in the first week
                </span>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                What's{" "}
                <span className="gradient-text-cyan-green">Included</span>
              </h2>
              <p className="text-xl text-gray-300">
                Your monthly plan includes everything you need
              </p>
            </div>

            <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-12 glow-cyan">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Full setup & customization",
                  "Calendar & CRM integration",
                  "Custom scripts, FAQs & workflows",
                  "Real-time call summaries",
                  "Automated follow-up messages",
                  "Unlimited after-hours coverage",
                  "Ongoing optimization & support",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-black/40 rounded-lg"
                  >
                    <CheckCircle className="w-6 h-6 text-brand-secondary shrink-0" />
                    <span className="text-lg text-white font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <p className="text-2xl font-bold text-white mb-2">
                  You don't lift a finger.
                </p>
                <p className="text-xl text-gray-300">
                  We build and manage everything for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4 bg-linear-to-b from-black to-[#0A0F1E]">
          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Pricing
            </h2>

            <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border-2 border-brand-primary/50 p-12 glow-cyan-strong">
              <div className="mb-6">
                <p className="text-gray-400 text-lg mb-2">Starting from</p>
                <p className="text-6xl md:text-7xl font-bold gradient-text-cyan-green animate-gradient">
                  $1,000
                </p>
                <p className="text-2xl text-gray-300 mt-2">/month</p>
              </div>

              <div className="space-y-3 mb-8">
                <p className="text-xl text-gray-300">No hiring.</p>
                <p className="text-xl text-gray-300">No training.</p>
                <p className="text-xl text-gray-300">No long-term contracts.</p>
                <p className="text-xl font-semibold text-white mt-4">
                  Just reliable, consistent 24/7 coverage.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="cta-section" className="relative py-20 px-4">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
          </div>

          <div className="absolute inset-0 opacity-20">
            <div className="grid-pattern"></div>
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Stop{" "}
              <span className="gradient-text-cyan-green animate-gradient">
                Losing Customers?
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's install your AI Receptionist and start capturing every call
              — day or night.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="/strategy-session"
                className="group px-10 py-5 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-xl shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 flex items-center gap-3 hover:scale-105 glow-button-strong"
              >
                <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                Book Your Demo
              </a>

              <a
                href="/strategy-session"
                className="group px-10 py-5 bg-white/5 backdrop-blur-sm text-white rounded-lg font-bold text-xl border-2 border-brand-primary/50 hover:bg-brand-primary/10 hover:border-brand-primary transition-all duration-300 flex items-center gap-3 hover:scale-105"
              >
                <Zap className="w-6 h-6" />
                See How It Works
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
