import {
  Linkedin,
  Twitter,
  Github,
  Facebook,
  Youtube,
  Rss,
  MapPin,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-brand-primary/20 py-12 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Logo + Footer Links */}
          <div className="flex flex-col justify-center gap-4 text-center md:text-left">
            <div>
              <img
                src="/advantage-ai-logo-text-horizontal.webp"
                alt="Advantage Labs"
                className="h-12 drop-shadow-[0_0_20px_rgba(0,170,255,0.5)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-500 text-sm">
              <Link href="/terms" className="hover:text-brand-primary transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-brand-primary transition-colors">
                Privacy
              </Link>
              <Link href="/blog" className="hover:text-brand-primary transition-colors">
                Blog
              </Link>
              <Link href="/ai-visibility-analyzer" className="hover:text-brand-primary transition-colors">
                AI Visibility Analyzer
              </Link>
              <Link href="/answer-engine-optimization/ai-visibility-review" className="hover:text-brand-primary transition-colors">
                AI Visibility Review
              </Link>
            </div>
          </div>

          {/* Social / Profile Links */}
          <div className="flex flex-wrap items-center gap-5 justify-center md:justify-end">
            <a href="https://www.youtube.com/@AdvantageLabsAI" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-400 hover:text-brand-primary transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/company/advantagelabsai" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-brand-primary transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://tiktok.com/@AdvantageLabsAI" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-gray-400 hover:text-brand-primary transition-colors">
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current">
                <title>TikTok</title>
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/AdvantageLabsAI/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-brand-primary transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="https://x.com/AdvantageLabsAI" target="_blank" rel="noopener noreferrer" aria-label="X" className="text-gray-400 hover:text-brand-primary transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="https://share.google/JukHo5iH6iA2oyrlB" target="_blank" rel="noopener noreferrer" aria-label="Google Business Profile" className="text-gray-400 hover:text-brand-primary transition-colors">
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current">
                <title>Google</title>
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
              </svg>
            </a>
            <a href="https://bsky.app/profile/advantagelabsai.bsky.social" target="_blank" rel="noopener noreferrer" aria-label="BlueSky" className="text-gray-400 hover:text-brand-primary transition-colors">
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current">
                <title>Bluesky</title>
                <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
              </svg>
            </a>
            <a href="https://github.com/sheridanwendt" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-brand-primary transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://feeds.transistor.fm/answer-engines" target="_blank" rel="noopener noreferrer" aria-label="Podcast RSS Feed" title="Podcast RSS Feed" className="text-gray-400 hover:text-brand-primary transition-colors">
              <Rss className="w-6 h-6" />
            </a>
          </div>
        </div>

        <p className="text-gray-500 text-sm text-center">
          © 2026 Advantage Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
