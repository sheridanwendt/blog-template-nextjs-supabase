import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowRight } from "lucide-react";
import { getBlogArticles } from "@/server/blogs";
import BlogPagination from "@/components/pagination";
import BlogSearchSec from "@/components/blog-search-section";
import { BlogArticle } from "@/types";

interface PageProps {
  params: Promise<{ pageNo: string }>;
  searchParams?: Promise<Record<string, string | undefined>>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { pageNo } = await params;
  const page = parseInt(pageNo ?? 1);

  const title = `Blog - The Assure Group`;
  const description =
    "Explore insights and articles from The Assure Group.";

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
    alternates: {
      canonical: `/blog/page/${page}`,
    },
  };
}

export default async function BlogPage({ params, searchParams }: PageProps) {
  const { pageNo } = await params;

  const page = parseInt(pageNo ?? 1);
  const searchParamsData = (await searchParams) || {};
  const { category } = searchParamsData;
  const {
    success,
    data: articles,
    totalPages,
    message,
  } = await getBlogArticles(page, category);
  if (!success) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2 text-brand-secondary">Error Loading Content</h1>
          <p className="text-brand-text-secondary">{message}</p>
        </div>
      </div>
    );
  }

  if (articles.length === 0 && page > 1) {
    notFound();
  }

  const getArticleSlug = (article: BlogArticle) => {
    if (article.slug) return article.slug;
    if (!article.published_url) return "#";
    const parts = article.published_url.split("/");
    return parts[parts.length - 1] || parts[parts.length - 2];
  };

  return (
    <div className="relative min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative min-h-[40vh] flex flex-col items-center justify-center px-4 pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-secondary mb-6 leading-tight">
            Our{" "}
            <span className="text-brand-primary">
              Blog
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-brand-text-secondary max-w-3xl mx-auto leading-relaxed">
            Insights, articles, and updates from The Assure Group
          </p>
        </div>
        <div className="mt-8">
          <BlogSearchSec category={category} />
        </div>
      </section>

      {/* LIST SECTION */}
      <section className="relative pb-20 px-4 z-10">
        <div className="relative max-w-5xl mx-auto">
          {articles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-brand-text-secondary">No articles found.</p>
            </div>
          ) : (
            <div className="space-y-6 mb-12">
              {articles.map((article) => {
                const dateObj = article.published_date
                  ? new Date(article.published_date)
                  : null;
                const category = article.categories?.[0];

                return (
                  <Link
                    key={article.uuid}
                    href={`/blog/${getArticleSlug(article)}`}
                    className="block group"
                  >
                    <article className="p-6 md:p-8 bg-white rounded-xl border border-gray-200 hover:border-brand-primary/50 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center flex-wrap gap-4 justify-between mb-4">
                        {/* Category */}
                        <div className="flex gap-2 flex-wrap">
                          {category &&
                            article.categories.map((cat) => (
                              <div
                                key={cat}
                                className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 rounded-full"
                              >
                                <span className="text-brand-primary font-medium text-xs uppercase tracking-wider">
                                  {cat}
                                </span>
                              </div>
                            ))}
                        </div>

                        {/* Date */}
                        <div className="flex items-center gap-2 text-sm text-brand-text-secondary">
                          <Calendar className="w-4 h-4 text-brand-primary" />
                          <time>
                            {dateObj
                              ? dateObj.toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })
                              : "Unknown date"}
                          </time>
                        </div>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold text-brand-secondary mb-3 group-hover:text-brand-primary transition-colors">
                        {article.title}
                      </h2>

                      {article.meta_description && (
                        <p className="text-brand-text-secondary mb-6 line-clamp-2 leading-relaxed">
                          {article.meta_description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-brand-primary font-semibold group-hover:gap-3 transition-all">
                        Read Article
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}

          <BlogPagination
            currentPage={page}
            totalPages={totalPages}
            baseUrl="/blog/page"
          />
        </div>
      </section>
    </div>
  );
}
