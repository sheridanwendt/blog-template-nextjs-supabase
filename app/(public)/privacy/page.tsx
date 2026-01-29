export function generateMetadata() {
  const title = "Privacy Policy - Advantage Labs";
  const description = "Privacy Policy for Advantage Labs services and website.";
  const imageUrl = `/api/og?headline=Privacy Policy - Advantage Labs&subheadline=Privacy Policy for Advantage Labs services and website.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/privacy`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      siteName: "Advantage Labs",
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

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Privacy Policy for Advantage Labs
          </h1>

          <p className="text-gray-400 mb-12">
            Effective Date: November 17, 2025
          </p>

          <div className="prose prose-invert prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-300">
                At Advantage Labs ("we," "our," or "us"), your privacy is
                important to us. This Privacy Policy explains how we collect,
                use, and protect your personal information when you visit our
                website (
                <a
                  href="https://advantagelabs.ai"
                  className="text-brand-primary hover:underline"
                >
                  https://advantagelabs.ai
                </a>
                ) or use our services. By accessing or using our site and
                services, you consent to the practices described in this policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                2. Information We Collect
              </h2>
              <p className="text-gray-300 mb-4">
                We may collect the following types of information:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  <strong>Contact Information:</strong> Name, email address,
                  phone number, and company details you provide when you fill
                  out forms, sign up for a consultation, or communicate with us.
                </li>
                <li>
                  <strong>Usage Information:</strong> Information about your
                  interactions with our website, including pages visited, links
                  clicked, IP address, browser type, and device information.
                </li>
                <li>
                  <strong>Cookies and Tracking Technologies:</strong> We may use
                  cookies, web beacons, and similar technologies to analyze
                  website traffic, enhance your user experience, and deliver
                  personalized content.
                </li>
                <li>
                  <strong>Communications:</strong> Any messages you send to us
                  via email, chat, or other communication channels.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-300 mb-4">
                We use the information we collect for purposes including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  Providing and improving our services, including AI solutions,
                  CRM automation, lead generation, chatbots, and web
                  development.
                </li>
                <li>Responding to inquiries and providing customer support.</li>
                <li>
                  Sending marketing communications, including newsletters,
                  updates, and promotional offers (where you have opted in).
                </li>
                <li>
                  Analyzing usage trends to improve our website, products, and
                  services.
                </li>
                <li>Complying with legal obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                4. Sharing Your Information
              </h2>
              <p className="text-gray-300 mb-4">
                We do not sell your personal information. We may share your
                information with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  <strong>Service Providers:</strong> Trusted third-party
                  vendors who perform services on our behalf, such as hosting,
                  email delivery, analytics, or CRM services.
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law,
                  regulation, or legal process.
                </li>
                <li>
                  <strong>Business Transfers:</strong> In connection with a
                  merger, acquisition, or sale of assets.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                5. Data Retention
              </h2>
              <p className="text-gray-300">
                We retain personal information only for as long as necessary to
                provide our services, comply with legal obligations, resolve
                disputes, and enforce our agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                6. Your Choices
              </h2>
              <p className="text-gray-300 mb-2">You may:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  Opt-out of marketing communications by following the
                  unsubscribe link in emails or contacting us directly.
                </li>
                <li>
                  Access, update, or delete your personal information by
                  contacting us at{" "}
                  <a
                    href="mailto:support@advantagelabs.ai"
                    className="text-brand-primary hover:underline"
                  >
                    support@advantagelabs.ai
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                7. Security
              </h2>
              <p className="text-gray-300">
                We implement reasonable technical and organizational measures to
                protect your information from unauthorized access, disclosure,
                alteration, or destruction. However, no method of transmission
                over the Internet or electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                8. Third-Party Links
              </h2>
              <p className="text-gray-300">
                Our website may contain links to third-party websites. We are
                not responsible for the privacy practices or content of these
                third parties. We encourage you to review their privacy
                policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                9. Children's Privacy
              </h2>
              <p className="text-gray-300">
                Our services are not directed to children under 13, and we do
                not knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                10. Updates to This Policy
              </h2>
              <p className="text-gray-300">
                We may update this Privacy Policy from time to time. Changes
                will be posted on this page with the updated effective date. We
                encourage you to review this policy periodically.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                11. Contact Us
              </h2>
              <p className="text-gray-300 mb-4">
                If you have any questions or concerns about this Privacy Policy,
                please contact us:
              </p>
              <p className="text-gray-300 mb-2">
                <strong>Advantage Labs</strong>
              </p>
              <p className="text-gray-300">
                Email:{" "}
                <a
                  href="mailto:support@advantagelabs.ai"
                  className="text-brand-primary hover:underline"
                >
                  support@advantagelabs.ai
                </a>
              </p>
              <p className="text-gray-300">
                Phone:{" "}
                <a
                  href="tel:+17206054383"
                  className="text-brand-primary hover:underline"
                >
                  +1-720-605-4383
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
