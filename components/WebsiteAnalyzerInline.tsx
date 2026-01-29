"use client";

import { useState } from "react";

export default function WebsiteAnalyzerInline() {
  const [url, setUrl] = useState("");

  const handleAnalyze = () => {
    if (!url.trim()) return;

    const encodedUrl = encodeURIComponent(url.trim());
    const reportUrl = `https://aeo.advantagelabs.ai/go/url/?domain_analyzer=${encodedUrl}&hostname=dashboard.searchatlas.com&userId=170816`;
    window.open(reportUrl, "_blank", "noopener,noreferrer");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAnalyze();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-16 px-4">
      <div className="bg-linear-to-br from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
          Get Your Free{" "}
          <span className="gradient-text-cyan-green">
            AI Buyer Visibility Report
          </span>
        </h2>
        <p className="text-gray-300 text-center mb-6">
          Discover how AI systems see your business in seconds
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your website URL"
            className="w-full sm:min-w-[320px] flex-1 sm:max-w-md px-4 py-3 rounded-lg border border-gray-600 bg-black text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
            aria-label="Website URL"
          />
          <button
            onClick={handleAnalyze}
            disabled={!url.trim()}
            className="px-8 py-3 bg-linear-to-r from-brand-primary to-brand-secondary text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-brand-primary/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none whitespace-nowrap"
            aria-label="Analyze website"
          >
            Analyze My Site
          </button>
        </div>
      </div>
    </div>
  );
}
