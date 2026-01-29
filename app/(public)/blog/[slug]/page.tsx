import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User, ArrowLeft } from "lucide-react";

import TableOfContents from "@/components/TableOfContents";
import { getBlogBySlug, getBlogSlugs } from "@/server/blogs";
import { OutlineItemType, PAAItem } from "@/types";
import ArticleContent from "@/components/ArticleContent";
import { getPaas } from "@/lib/utils";
import { createClient } from "@supabase/supabase-js";
import { processHtml, processOutline } from "@/lib/process-html";

export const dynamic = "force-static";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await getBlogSlugs({ supabase: supabase });

  return data.map((item: { slug: string }) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const { data: article } = await getBlogBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const title = `${article.title} | The Assure Group Blog`;
  const description =
    article.meta_description ||
    (article.html_content
      ? article.html_content.replace(/<[^>]*>/g, "").substring(0, 160)
      : "");

  return {
    title,
    description,
    alternates: {
      canonical: article.canonical_link,
    },
    keywords: article.primary_keyword ? [article.primary_keyword] : [],
    openGraph: {
      title,
      description,
      locale: "en_US",
      type: "article",
      publishedTime: article.created_at!,
      authors: ["The Assure Group"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const { success, data: article } = await getBlogBySlug(slug);
  if (!success || !article) {
    notFound();
  }

  const parsedPaas = getPaas(article.paa_questions as unknown as PAAItem[]);

  const processedHtml = processHtml(article.html_content || "");
  const processedOutline = processOutline(article.outline as OutlineItemType[]);

  const publishedDate = article.published_date
    ? new Date(article.published_date)
    : null;
  const formattedPublishedDate = publishedDate
    ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(publishedDate)
    : null;
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <article className="relative py-32 px-4">
        <div className="relative app-container">
          {/* Back Button */}
          <Link
            href="/blog"
            className="flex items-center gap-2 text-brand-text-secondary hover:text-brand-primary transition-colors mb-8 w-fit"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 max-w-4xl">
              {/* Header Section */}
              <div className="mb-8">
                <div className="flex items-center gap-6 text-sm text-brand-text-secondary mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand-primary" />
                    <span>
                      {formattedPublishedDate && formattedPublishedDate}
                    </span>
                  </div>

                  <Link
                    href={`/author/${article?.authors?.author_slug}`}
                    className="flex items-center gap-2 hover:text-brand-primary transition-colors"
                  >
                    {article?.authors?.image_url ? (
                      <img
                        src={article?.authors?.image_url}
                        alt={article?.authors?.name || ""}
                        className="size-4 rounded-full"
                      />
                    ) : (
                      <User className="size-4" />
                    )}
                    <span>{article?.authors?.name || "The Assure Group"}</span>
                  </Link>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-secondary mb-6 leading-tight">
                  {article.title}
                </h1>

                {article.primary_keyword && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 rounded-full border border-brand-primary/30">
                    <span className="text-brand-primary font-semibold text-sm capitalize">
                      {article.primary_keyword}
                    </span>
                  </div>
                )}
              </div>

              {/* Main Content (Client Component Wrapper) */}
              <ArticleContent htmlContent={processedHtml.html || ""} />

              {/* FAQs Section */}
              {parsedPaas.length > 0 && (
                <section className="mt-16 p-8 bg-gray-50 rounded-2xl border border-gray-200">
                  <h2 className="text-3xl font-bold text-brand-secondary mb-8">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    {parsedPaas.map((item, index) => (
                      <div
                        key={index}
                        className="border-b border-gray-200 pb-6 last:border-0 last:pb-0"
                      >
                        <h3 className="text-xl font-semibold text-brand-secondary mb-3">
                          {item.question}
                        </h3>
                        <p className="text-brand-text-secondary leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* CTA Section */}
              {article.cta && (
                <div className="mt-16 p-8 bg-brand-primary/10 rounded-2xl border border-brand-primary/30 text-center">
                  <p className="text-2xl font-bold text-brand-secondary mb-6">
                    {article?.cta}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block px-8 py-4 bg-brand-primary text-white rounded-lg font-bold text-lg hover:bg-brand-primary/90 transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
              )}
            </div>

            {/* Table of Contents Sidebar */}
            <div className="hidden lg:block w-80 shrink-0">
              <div className="sticky top-32">
                <TableOfContents outline={processedOutline} />
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
