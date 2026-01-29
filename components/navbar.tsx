'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track pathname changes to auto-close mobile menu
  const pathname = usePathname();

  // Auto-close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="app-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-brand-secondary font-bold text-xl">
              The Assure Group
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-brand-text-secondary hover:text-brand-primary transition-colors font-medium"
            >
              Home
            </Link>

            <Link
              href="/blog"
              className="text-brand-text-secondary hover:text-brand-primary transition-colors font-medium"
            >
              Blog
            </Link>

            <Link
              href="/contact"
              className="px-6 py-2.5 bg-brand-primary text-white rounded-lg font-bold text-sm hover:bg-brand-primary/90 hover:shadow-lg hover:shadow-brand-primary/30 transition-all duration-300"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-secondary p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

            {/* Mobile Menu Panel */}
            {isMobileMenuOpen && (
              <div className="absolute top-20 left-0 w-full bg-white border-t border-gray-200 shadow-lg animate-in slide-in-from-top-5 duration-200">
                <div className="px-4 py-6 space-y-4">
                  <Link
                    href="/"
                    className="block text-brand-text-secondary hover:text-brand-primary transition-colors font-medium py-2"
                  >
                    Home
                  </Link>

                  <Link
                    href="/blog"
                    className="block text-brand-text-secondary hover:text-brand-primary transition-colors font-medium py-2"
                  >
                    Blog
                  </Link>

                  <Link
                    href="/contact"
                    className="block text-center px-6 py-2.5 bg-brand-primary text-white rounded-lg font-bold text-sm hover:bg-brand-primary/90 transition-all"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
