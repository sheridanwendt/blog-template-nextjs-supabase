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

  const title = `${article.title} | Advantage Labs AI Blog`;
  const description =
    article.meta_description ||
    (article.html_content
      ? article.html_content.replace(/<[^>]*>/g, "").substring(0, 160)
      : "");
  const imageUrl = `/api/og?headline=${encodeURIComponent(
    article.title || ""
  )}&subheadline=${encodeURIComponent(description || "")}`;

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
      url: `https://advantagelabs.ai/blog/${slug}`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],

      locale: "en_US",
      type: "article",
      publishedTime: article.created_at!,
      authors: ["Advantage Labs AI"],
    },
    twitter: {
      card: "summary_large_image",
      site: "@AdvantageAILabs",
      creator: "@AdvantageAILabs",
      title,
      description,
      images: [imageUrl],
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
    <div className="min-h-screen bg-black overflow-hidden">
      <article className="relative py-32 px-4">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid-pattern"></div>
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>

        <div className="relative app-container">
          {/* Back Button */}
          <Link
            href="/blog"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 w-fit"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 max-w-4xl">
              {/* Header Section */}
              <div className="mb-8">
                <div className="flex items-center gap-6 text-sm text-gray-400 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {formattedPublishedDate && formattedPublishedDate}
                    </span>
                  </div>

                  <Link
                    href={`/author/${article?.authors?.author_slug}`}
                    className="flex items-center gap-2"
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
                    <span>{article?.authors?.name || "Advantage Labs AI"}</span>
                  </Link>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  {article.title}
                </h1>

                {article.primary_keyword && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-brand-primary/20 to-brand-secondary/20 rounded-full border border-brand-primary/50">
                    <span className="text-brand-secondary font-semibold text-sm capitalize">
                      {article.primary_keyword}
                    </span>
                  </div>
                )}
              </div>

              {/* Main Content (Client Component Wrapper) */}
              <ArticleContent htmlContent={processedHtml.html || ""} />

              {/* FAQs Section */}
              {parsedPaas.length > 0 && (
                <section className="mt-16 p-8 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30">
                  <h2 className="text-3xl font-bold text-white mb-8 gradient-text-cyan-green">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    {parsedPaas.map((item, index) => (
                      <div
                        key={index}
                        className="border-b border-brand-primary/20 pb-6 last:border-0 last:pb-0"
                      >
                        <h3 className="text-xl font-semibold text-white mb-3">
                          {item.question}
                        </h3>
                        <p className="text-gray-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* CTA Section */}
              {article.cta && (
                <div className="mt-16 p-8 bg-linear-to-r from-brand-primary/10 to-brand-secondary/10 backdrop-blur-sm rounded-2xl border border-brand-primary/50 text-center">
                  <p className="text-2xl font-bold text-white mb-6">
                    {article?.cta}
                  </p>
                  <Link
                    href="/strategy-session"
                    className="inline-block px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all duration-300 hover:scale-105"
                  >
                    Book a Strategy Session
                  </Link>
                </div>
              )}
            </div>

            {/* Table of Contents Sidebar */}
            {/* Make sure your TableOfContents component accepts outline prop */}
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
