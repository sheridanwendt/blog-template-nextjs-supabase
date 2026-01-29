import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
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
  const page = parseInt(pageNo);

  const title = `Blog Page ${page} - Advantage Labs AI`;
  const description =
    "Explore expert insights on AI automation, business transformation, and cutting-edge AI solutions.";
  const imageUrl = `/api/og?headline=Blog Page ${page} - Advantage Labs AI&subheadline=Explore expert insights on AI automation, business transformation, and cutting-edge AI solutions.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/blog/page/${page}`,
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
    alternates: {
      canonical: `/blog/page/${page}`,
    },
  };
}

// 2. SERVER COMPONENT
export default async function BlogPage({ params, searchParams }: PageProps) {
  const { pageNo } = await params;
  const searchParamsData = (await searchParams) || {};
  const { category } = searchParamsData;

  const page = parseInt(pageNo);

  // Basic validation
  if (isNaN(page) || page < 1) {
    redirect("/blog/page/1");
  }

  // Fetch Data on the Server
  const {
    success,
    data: articles,
    totalPages,
    message,
  } = await getBlogArticles(page, category);

  if (!success) {
    // You might want to render a specific error component here
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-2">Error Loading Content</h1>
          <p className="text-gray-400">{message}</p>
        </div>
      </div>
    );
  }

  // If page is out of bounds, 404
  if (articles.length === 0 && page > 1) {
    notFound();
  }

  // Helper for URL/Slug logic
  const getArticleSlug = (article: BlogArticle) => {
    // Prefer the explicit slug column from DB, fallback to parsing URL
    if (article.slug) return article.slug;
    if (!article.published_url) return "#";
    const parts = article.published_url.split("/");
    return parts[parts.length - 1] || parts[parts.length - 2];
  };

  return (
    <div className="relative min-h-screen bg-black">
      {/* Background Elements */}
      <section className="absolute z-0 inset-x-0 min-h-[50vh] flex items-center justify-center  px-4 pt-32 pb-20 opacity-70">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 size-56 sm:size-96 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 size-56 sm:size-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow"></div>
        </div>

        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>
        <div className="absolute inset-0 opacity-30 grid-pattern"></div>
      </section>
      {/* End Background Elements */}
      {/* HERO SECTION */}
      <section className="relative z- min-h-[50vh] flex flex-col items-center justify-center px-4 pt-32 pb-20 gap-10">
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            The{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-primary to-brand-secondary">
              AI{" "}
            </span>
            Advantage{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-primary to-brand-secondary">
              Blog
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Expert insights on AI automation, business transformation, and the
            future of intelligent systems
          </p>
        </div>
        <BlogSearchSec category={category} />{" "}
      </section>

      {/* LIST SECTION */}
      <section className="relative pb-20 px-4 z-10">
        <div className="absolute inset-0 opacity-20 grid-pattern"></div>

        <div className="relative max-w-5xl mx-auto">
          {articles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-400">No articles found.</p>
            </div>
          ) : (
            <div className="space-y-8 mb-12">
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
                    <article className="p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300 shadow-[0_0_0_transparent] hover:shadow-[0_0_20px_rgba(0,170,255,0.15)]">
                      <div className="flex items-center justify-between mb-4">
                        {/* Category */}
                        {category && (
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-secondary/10 rounded-full border border-brand-secondary/20">
                            <span className="text-brand-secondary font-medium text-xs uppercase tracking-wider">
                              {category}
                            </span>
                          </div>
                        )}

                        {/* Date */}
                        <div className="flex items-center gap-2 text-sm text-gray-400">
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

                      <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                        {article.title}
                      </h2>

                      {article.meta_description && (
                        <p className="text-gray-400 mb-6 line-clamp-2 leading-relaxed">
                          {article.meta_description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-brand-secondary font-semibold group-hover:gap-3 transition-all">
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
