export function generateMetadata() {
  const title = "Contact - Advantage Labs AI";
  const description =
    "Contact Advantage Labs AI for any questions or inquiries.";
  const imageUrl = `/api/og?headline=Contact - Advantage Labs AI&subheadline=Contact Advantage Labs AI for any questions or inquiries.`;

  return {
    title,
    description,
    noindex: true,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/contact`,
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

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black">
      <main className="relative pt-32 pb-20 px-4">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow" />
        </div>

        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black" />
        <div className="absolute inset-0 opacity-30">
          <div className="grid-pattern" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              <span className="gradient-text-cyan-green animate-gradient">
                Contact Us
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Have any questions or inquiries? Contact us below.
            </p>
          </div>

          {/* Form */}
          <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-xl md:rounded-2xl border border-brand-primary/30 p-2 md:p-8 lg:p-12 glow-cyan shadow-2xl">
            <div className="bg-black/40 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-4 border border-brand-primary/20">
              <iframe
                src="https://api.advantagelabs.ai/widget/form/hVGWqHqVprbBF0tdusgk"
                style={{
                  width: "100%",
                  border: "none",
                  overflow: "hidden",
                  minHeight: "740px",
                }}
                scrolling="auto"
                id="rAiSoGPRao7QaTF05eGu_1763091161440"
                title="Contact Us"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
