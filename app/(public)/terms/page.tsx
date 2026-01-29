export function generateMetadata() {
  const title = "Terms of Use - The Assure Group";
  const description = "Terms of Use for The Assure Group services and website.";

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

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <main className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-brand-secondary">Terms of Use</h1>

          <p className="text-brand-text-secondary mb-12">
            Effective Date: January 1, 2026
          </p>

          <div className="prose prose-lg max-w-none space-y-8">
            <p className="text-brand-text-secondary">
              Welcome to The Assure Group ("Company," "we," "our," "us"). By
              accessing or using our website or our services, you agree to comply with and be
              bound by the following Terms of Use. Please read them carefully.
              If you do not agree, do not use our Site or services.
            </p>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                1. Use of the Site
              </h2>
              <p className="text-brand-text-secondary mb-4">
                You may use the Site for lawful purposes only.
              </p>
              <p className="text-brand-text-secondary mb-2">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2 text-brand-text-secondary">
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
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                2. Services
              </h2>
              <p className="text-brand-text-secondary mb-2">
                The Assure Group provides professional services and solutions.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-brand-text-secondary">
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
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                3. Accounts
              </h2>
              <p className="text-brand-text-secondary mb-2">
                Some Site features or services may require an account. You agree
                to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-brand-text-secondary">
                <li>Provide accurate and complete information.</li>
                <li>Maintain the security of your account credentials.</li>
                <li>
                  Notify us immediately of any unauthorized use of your account.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                4. Intellectual Property
              </h2>
              <p className="text-brand-text-secondary mb-2">
                All content on the Site, including text, graphics, logos,
                images, videos, and code, is the property of The Assure Group or its
                licensors.
              </p>
              <p className="text-brand-text-secondary">
                You may not use our trademarks, logos, or content without prior
                written permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">5. Privacy</h2>
              <p className="text-brand-text-secondary">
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
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                6. Third-Party Links
              </h2>
              <p className="text-brand-text-secondary">
                The Site may contain links to third-party websites. We are not
                responsible for the content, privacy practices, or accuracy of
                any third-party sites.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                7. Disclaimers
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-brand-text-secondary">
                <li>
                  The Site and services are provided "as is" without warranties
                  of any kind, express or implied.
                </li>
                <li>
                  The Assure Group does not guarantee uninterrupted access,
                  error-free content, or specific results from our services.
                </li>
                <li>Use of our Site and services is at your own risk.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                8. Limitation of Liability
              </h2>
              <p className="text-brand-text-secondary">
                To the maximum extent permitted by law, The Assure Group is not
                liable for any indirect, incidental, consequential, or punitive
                damages arising from your use of the Site or services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                9. Indemnification
              </h2>
              <p className="text-brand-text-secondary">
                You agree to indemnify and hold harmless The Assure Group, its
                affiliates, and employees from any claims, damages, or losses
                arising from your use of the Site or violation of these Terms of
                Use.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                10. Modifications
              </h2>
              <p className="text-brand-text-secondary">
                We may update these Terms of Use at any time. Changes will be
                posted on this page, and the "Effective Date" will be updated.
                Continued use of the Site after updates constitutes acceptance
                of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-secondary mb-4">
                11. Contact Information
              </h2>
              <p className="text-brand-text-secondary mb-2">
                For questions or concerns about these Terms of Use, please
                contact us:
              </p>
              <p className="text-brand-text-secondary">
                Email:{" "}
                <a
                  href="mailto:contact@theassuregroup.com"
                  className="text-brand-primary hover:underline"
                >
                  contact@theassuregroup.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
