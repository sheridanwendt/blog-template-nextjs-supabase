'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  // Desktop dropdown state with delayed close
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track pathname changes to auto-close mobile menu
  const pathname = usePathname();

  // Auto-close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  /**
   * Desktop Dropdown: Handle mouse enter with immediate open
   */
  const handleDropdownMouseEnter = () => {
    // Clear any pending close timeout
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsDropdownOpen(true);
  };

  /**
   * Desktop Dropdown: Handle mouse leave with delayed close
   * Delay prevents flicker when moving cursor between trigger and panel
   */
  const handleDropdownMouseLeave = () => {
    // Add 200ms delay before closing
    closeTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 200);
  };

  /**
   * Clean up timeout on unmount
   */
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-brand-primary/20">
      <div className="app-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.webp"
              alt="Advantage Labs"
              className="h-10 drop-shadow-[0_0_20px_rgba(0,170,255,0.5)] group-hover:drop-shadow-[0_0_30px_rgba(0,170,255,0.7)] transition-all"
            />
            <span className="text-white font-bold text-xl gradient-text-cyan-green">
              Advantage Labs
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
            >
              Home
            </Link>

            {/* AEO Dropdown - Controlled with delayed close */}
            <div
              className="relative"
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <button
                className="flex items-center gap-1 text-gray-300 hover:text-brand-primary font-medium transition-colors"
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                AEO
                <ChevronDown className="w-4 h-4" />
              </button>
              {/* Dropdown panel - stays open during delayed close window */}
              <div
                className={`absolute left-0 mt-2 w-64 bg-black/90 backdrop-blur-lg border border-brand-primary/30 rounded-xl shadow-lg transition-opacity z-50 ${
                  isDropdownOpen
                    ? 'opacity-100 pointer-events-auto'
                    : 'opacity-0 pointer-events-none'
                }`}
              >
                <div className="flex flex-col p-4 space-y-3">
                  <Link
                    href="/ai-visibility-analyzer"
                    className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
                  >
                    AI Visibility Analyzer
                  </Link>
                  <Link
                    href="/answer-engine-optimization/ai-visibility-review"
                    className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
                  >
                    AI Visibility Review
                  </Link>
                  <Link
                    href="/answer-engine-optimization/advantage-engine"
                    className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
                  >
                    Advantage Engine
                  </Link>
                  <Link
                    href="/answer-engine-optimization/implementation"
                    className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
                  >
                    Implementation
                  </Link>
                  <Link
                    href="/answer-engine-optimization"
                    className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
                  >
                    What is AEO?
                  </Link>
                  <Link
                    href="/answer-engine-optimization/ai-findability-framework"
                    className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
                  >
                    AI Findability Framework
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/advantage-os"
              className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
            >
              Advantage OS
            </Link>

            <Link
              href="/agents"
              className="text-gray-300 hover:text-brand-primary transition-colors font-medium"
            >
              AI Agents
            </Link>

            <a
              href="https://advantagelabs.ai/contact"
              className="px-6 py-2.5 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-sm hover:shadow-lg hover:shadow-brand-primary/50 transition-all duration-300 hover:scale-105"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle - Auto-closes on route change */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 hover:bg-brand-primary/10 rounded-lg transition-colors"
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
              <div className="absolute top-20 left-0 w-full bg-black/95 backdrop-blur-lg border-t border-brand-primary/20 shadow-2xl animate-in slide-in-from-top-5 duration-200">
                <div className="px-4 py-6 space-y-4">
                  <Link
                    href="/"
                    className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-2"
                  >
                    Home
                  </Link>
                  {/* Mobile AEO Dropdown */}
                  <div className="flex flex-col pl-2 space-y-2">
                    <span className="text-gray-400 font-semibold text-sm uppercase">
                      AEO
                    </span>
                    <Link
                      href="/ai-visibility-analyzer"
                      className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-1"
                    >
                      AI Visibility Analyzer
                    </Link>
                    <Link
                      href="/answer-engine-optimization/ai-visibility-review"
                      className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-1"
                    >
                      AI Visibility Review
                    </Link>
                    <Link
                      href="/answer-engine-optimization/advantage-engine"
                      className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-1"
                    >
                      Advantage Engine
                    </Link>
                    <Link
                      href="/answer-engine-optimization/implementation"
                      className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-1"
                    >
                      Implementation
                    </Link>
                    <Link
                      href="/answer-engine-optimization"
                      className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-1"
                    >
                      What is AEO?
                    </Link>
                    <Link
                      href="/answer-engine-optimization/ai-findability-framework"
                      className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-1"
                    >
                      AI Findability Framework
                    </Link>
                  </div>

                  <Link
                    href="/advantage-os"
                    className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-2"
                  >
                    Advantage OS
                  </Link>

                  <Link
                    href="/agents"
                    className="block text-gray-300 hover:text-brand-primary transition-colors font-medium py-2"
                  >
                    AI Agents
                  </Link>

                  <a
                    href="https://api.advantagelabs.ai/widget/form/hVGWqHqVprbBF0tdusgk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center px-6 py-2.5 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-sm hover:shadow-lg transition-all"
                  >
                    Contact
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
