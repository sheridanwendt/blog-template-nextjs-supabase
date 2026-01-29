import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo + Footer Links */}
          <div className="flex flex-col justify-center gap-4 text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-brand-secondary font-bold text-xl">
                The Assure Group
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-brand-text-secondary text-sm">
              <Link href="/terms" className="hover:text-brand-primary transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-brand-primary transition-colors">
                Privacy
              </Link>
              <Link href="/blog" className="hover:text-brand-primary transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-brand-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-right">
            <p className="text-brand-text-secondary text-sm">
              Questions? Get in touch.
            </p>
            <Link
              href="/contact"
              className="text-brand-primary hover:text-brand-primary/80 font-medium transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <p className="text-brand-text-secondary text-sm text-center">
          &copy; {new Date().getFullYear()} The Assure Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
