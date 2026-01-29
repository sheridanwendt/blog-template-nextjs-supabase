export function generateMetadata() {
  const title = "Terms of Use - Advantage Labs";
  const description = "Terms of Use for Advantage Labs services and website.";
  const imageUrl = `/api/og?headline=Terms of Use - Advantage Labs&subheadline=Terms of Use for Advantage Labs services and website.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/terms`,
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

export default function Terms() {
  return (
    <div className="min-h-screen bg-black text-white">
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms of Use</h1>

          <p className="text-gray-400 mb-12">
            Effective Date: November 17, 2025
          </p>

          <div className="prose prose-invert prose-lg max-w-none space-y-8">
            <p className="text-gray-300">
              Welcome to Advantage Labs ("Company," "we," "our," "us"). By
              accessing or using our website{" "}
              <a
                href="https://www.advantagelabs.ai"
                className="text-brand-primary hover:underline"
              >
                www.advantagelabs.ai
              </a>{" "}
              (the "Site") or our services, you agree to comply with and be
              bound by the following Terms of Use. Please read them carefully.
              If you do not agree, do not use our Site or services.
            </p>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                1. Use of the Site
              </h2>
              <p className="text-gray-300 mb-4">
                You may use the Site for lawful purposes only.
              </p>
              <p className="text-gray-300 mb-2">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  Access the Site in a way that could disrupt or harm the Site,
                  servers, or networks.
                </li>
                <li>
                  Copy, reproduce, or distribute Site content without
                  permission.
                </li>
                <li>
                  Attempt to gain unauthorized access to our systems or data.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                2. Services
              </h2>
              <p className="text-gray-300 mb-2">
                Advantage Labs provides AI-powered services including, but not
                limited to: workflow automation, CRM/funnel automation, lead
                generation, AI chatbots, web development, content creation, and
                business strategy consulting.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  Services may be offered via our Site, third-party platforms,
                  or dedicated applications.
                </li>
                <li>
                  Availability of services may vary and is subject to change.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                3. Accounts
              </h2>
              <p className="text-gray-300 mb-2">
                Some Site features or services may require an account. You agree
                to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>Provide accurate and complete information.</li>
                <li>Maintain the security of your account credentials.</li>
                <li>
                  Notify us immediately of any unauthorized use of your account.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                4. SMS & Phone Communications
              </h2>
              <p className="text-gray-300 mb-4">
                By providing your phone number, you consent to receive SMS, MMS,
                or phone communications from Advantage Labs regarding services,
                promotions, updates, and marketing.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  <strong>Message frequency:</strong> Up to 4 messages per week,
                  depending on campaign and service updates.
                </li>
                <li>
                  <strong>Costs:</strong> Standard messaging and data rates may
                  apply. Check with your carrier.
                </li>
                <li>
                  <strong>Opt-out:</strong> Reply "STOP" to any message to
                  unsubscribe from marketing communications. Opting out will
                  prevent further marketing messages but will not affect
                  service-related messages.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                5. Intellectual Property
              </h2>
              <p className="text-gray-300 mb-2">
                All content on the Site, including text, graphics, logos,
                images, videos, and code, is the property of Advantage Labs or its
                licensors.
              </p>
              <p className="text-gray-300">
                You may not use our trademarks, logos, or content without prior
                written permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Privacy</h2>
              <p className="text-gray-300">
                Your use of the Site is also governed by our{" "}
                <a
                  href="/privacy"
                  className="text-brand-primary hover:underline"
                >
                  Privacy Policy
                </a>
                . We collect and process data in accordance with applicable
                laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                7. Third-Party Links
              </h2>
              <p className="text-gray-300">
                The Site may contain links to third-party websites. We are not
                responsible for the content, privacy practices, or accuracy of
                any third-party sites.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                8. Disclaimers
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>
                  The Site and services are provided "as is" without warranties
                  of any kind, express or implied.
                </li>
                <li>
                  Advantage Labs does not guarantee uninterrupted access,
                  error-free content, or specific results from our services.
                </li>
                <li>Use of our Site and services is at your own risk.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                9. Limitation of Liability
              </h2>
              <p className="text-gray-300">
                To the maximum extent permitted by law, Advantage Labs is not
                liable for any indirect, incidental, consequential, or punitive
                damages arising from your use of the Site or services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                10. Indemnification
              </h2>
              <p className="text-gray-300">
                You agree to indemnify and hold harmless Advantage Labs, its
                affiliates, and employees from any claims, damages, or losses
                arising from your use of the Site or violation of these Terms of
                Use.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                11. Modifications
              </h2>
              <p className="text-gray-300">
                We may update these Terms of Use at any time. Changes will be
                posted on this page, and the "Effective Date" will be updated.
                Continued use of the Site after updates constitutes acceptance
                of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                12. Governing Law
              </h2>
              <p className="text-gray-300">
                These Terms are governed by the laws of the State of [Insert
                State], without regard to its conflict of law rules. Any
                disputes shall be resolved in the state or federal courts
                located in [Insert County/City, State].
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                13. Contact Information
              </h2>
              <p className="text-gray-300 mb-2">
                For questions or concerns about these Terms of Use, please
                contact us:
              </p>
              <p className="text-gray-300">
                Email:{" "}
                <a
                  href="mailto:info@advantagelabs.ai"
                  className="text-brand-primary hover:underline"
                >
                  hello@advantagelabs.ai
                </a>
              </p>
              <p className="text-gray-300">Phone: +1 (720) 605-4383</p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
