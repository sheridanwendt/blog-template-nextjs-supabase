import { getFeatureBlogs } from "@/server/blogs";
import { BookOpen, ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export default async function Blog() {
  const { data: blogPosts, success, message } = await getFeatureBlogs();

  const getSlugFromUrl = (url?: string) => {
    if (!url) return "";
    const parts = url.split("/");
    return parts[parts.length - 1] || parts[parts.length - 2];
  };

  const parsePublishedDate = (dateString?: string) => {
    if (!dateString) return null;
    const fixed = dateString.replace(" ", "T");
    const parsed = new Date(fixed);
    return isNaN(parsed.getTime()) ? null : parsed;
  };

  return (
    <section className="relative py-20 px-4">
      <div className="absolute inset-0 opacity-30">
        <div className="grid-pattern"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <BookOpen className="w-8 h-8 text-brand-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Latest from the{" "}
              <span className="gradient-text-cyan-green">Blog</span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Insights, guides, and strategies to help you leverage AI effectively
          </p>
        </div>

        {!blogPosts ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <article
                key={i}
                className="p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 animate-pulse"
              >
                <div className="h-6 w-24 bg-brand-primary/20 rounded-full mb-4"></div>
                <div className="h-6 bg-white/10 rounded mb-3"></div>
                <div className="h-4 bg-white/10 rounded mb-2"></div>
                <div className="h-4 bg-white/10 rounded mb-6"></div>
                <div className="h-4 w-24 bg-brand-primary/20 rounded"></div>
              </article>
            ))}
          </div>
        ) : blogPosts.length === 0 && !success ? (
          <div className="text-center py-12 mb-12">{message}</div>
        ) : (
          <div className="relative mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {blogPosts.map((post) => {
                const pubDate = parsePublishedDate(post.published_date!);
                return (
                  <Link
                    key={post.uuid}
                    href={`/blog/${getSlugFromUrl(post.published_url!)}`}
                  >
                    <article className="group p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 cursor-pointer glow-cyan">
                      <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                          {Array.isArray(post.categories) &&
                            post.categories.length > 0 && (
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-secondary/10 rounded-full">
                                <span className="text-brand-secondary font-medium text-xs">
                                  {post.categories[0]?.toString()}
                                </span>
                              </div>
                            )}

                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <Calendar className="w-3 h-3 text-brand-primary" />
                            <time>
                              {pubDate
                                ? pubDate.toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })
                                : "TBD"}
                            </time>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors line-clamp-2 flex-grow">
                          {post.title}
                        </h3>

                        <div className="flex items-center gap-2 text-brand-secondary font-semibold group-hover:gap-3 transition-all mt-auto">
                          Read Article
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-lg font-semibold text-lg border-2 border-brand-primary/50 hover:bg-brand-primary/10 hover:border-brand-primary transition-all duration-300 hover:scale-105"
          >
            View All Articles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
