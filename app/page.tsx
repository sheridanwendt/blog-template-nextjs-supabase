import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "The Assure Group";
  const description =
    "Professional services and solutions for your business needs.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Placeholder */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-secondary mb-6">
            Welcome to The Assure Group
          </h1>
          <p className="text-xl text-brand-text-secondary mb-8 max-w-2xl mx-auto">
            Professional services and solutions for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-3 bg-brand-primary text-white rounded-lg font-semibold hover:bg-brand-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Get in Touch
            </a>
            <a
              href="/blog"
              className="px-8 py-3 bg-white text-brand-secondary border-2 border-brand-secondary rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Read Our Blog
            </a>
          </div>
        </div>
      </section>

      {/* Placeholder Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-brand-secondary mb-4">
            Coming Soon
          </h2>
          <p className="text-brand-text-secondary max-w-2xl mx-auto">
            We are working on bringing you an exceptional experience. Stay tuned for updates.
          </p>
        </div>
      </section>
    </div>
  );
}
