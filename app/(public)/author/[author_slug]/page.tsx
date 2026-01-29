import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  ArrowRight,
  ArrowLeft,
  User,
  Globe,
  Link as LinkIcon,
} from "lucide-react";
import { getAuthorBySlug, getAuthorSlugs } from "@/server/authors";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-static";
export const revalidate = 86400; // 1 day

interface PageProps {
  params: Promise<{ author_slug: string }>;
}

export async function generateStaticParams() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await getAuthorSlugs({ supabase: supabase });

  return data.map((item: { author_slug: string }) => ({
    author_slug: item.author_slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { author_slug } = await params;

  const { data: author } = await getAuthorBySlug(author_slug);

  if (!author) {
    return {
      title: "Author Not Found",
    };
  }

  const title = `${author.name || "Author"} | Advantage Labs AI`;
  const description =
    author.bio ||
    `Read articles by ${author.name || "this author"} on Advantage Labs AI.`;

  const imageUrl = `/api/og?headline=${encodeURIComponent(
    author.name || "Author"
  )}&subheadline=${encodeURIComponent(description || "")}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://advantagelabs.ai/author/${author_slug}`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "profile",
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

export default async function AuthorPage({ params }: PageProps) {
  const { author_slug } = await params;
  const { success, data: author } = await getAuthorBySlug(author_slug);

  if (!success || !author) {
    notFound();
  }

  const socialLinks = author.social_links as {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
    [key: string]: string | undefined;
  } | null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <div className="relative py-32 px-4">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid-pattern"></div>
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>

        <div className="relative app-container max-w-6xl mx-auto">
          {/* Back Button */}
          <Link
            href="/blog"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 w-fit"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>

          {/* Author Profile Card */}
          <div className="bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 p-8 mb-12">
            <div className="flex flex-col md:flex-row md:gap-8 gap-4">
              {/* Profile Picture */}
              <div className="flex-shrink-0">
                {author.image_url ? (
                  <img
                    src={author.image_url}
                    alt={author.name || "Author"}
                    className="size-16 md:size-32 rounded-full object-cover border-4 border-brand-primary/30"
                  />
                ) : (
                  <div className="size-16 md:size-32 rounded-full bg-brand-primary/20 border-4 border-brand-primary/30 flex items-center justify-center">
                    <User className="md:size-16 size-8 text-brand-primary/50" />
                  </div>
                )}
              </div>

              {/* Author Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h1 className="text-3xl md:text-5xl font-bold text-white">
                    {author.name || "Author"}
                  </h1>
                  {/* Host Badge - You can make this conditional based on author data */}
                  {/* <span className="inline-flex items-center px-4 py-1 bg-brand-primary text-white rounded-full text-sm font-semibold">
                    Host
                  </span> */}
                </div>

                {/* Social Links */}
                {socialLinks && (
                  <div className="flex items-center gap-4 mb-6 flex-wrap">
                    {socialLinks.twitter && (
                      <a
                        href={socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-primary transition-colors"
                        aria-label="Twitter"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                    )}
                    {socialLinks.linkedin && (
                      <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-primary transition-colors"
                        aria-label="LinkedIn"
                      >
                        <svg
                          className="size-4.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.926 2.064 2.065 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                    )}
                    {socialLinks.github && (
                      <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-primary transition-colors"
                        aria-label="GitHub"
                      >
                        <svg
                          className="size-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-1.004-.013-1.845-2.757.6-3.338-1.169-3.338-1.169-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                    )}
                    {socialLinks.website && (
                      <a
                        href={socialLinks.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-primary transition-colors"
                        aria-label="Website"
                      >
                        <Globe className="w-5 h-5" />
                      </a>
                    )}
                    {author.website && (
                      <a
                        href={author.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-primary transition-colors"
                        aria-label="Website"
                      >
                        <LinkIcon className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                )}

                {/* Bio */}
                {author.bio && (
                  <div className="border-t border-brand-primary/20 pt-6">
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {author.bio}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Author's Articles */}
          {author.articles && author.articles.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">
                Articles by {author.name || "this author"}
              </h2>
              <div className="space-y-6">
                {author.articles.map((article: any) => {
                  const dateObj = article.published_date
                    ? new Date(article.published_date)
                    : null;

                  return (
                    <Link
                      key={article.uuid}
                      href={`/blog/${article.slug}`}
                      className="block group"
                    >
                      <article className="p-6 bg-linear-to-br from-brand-primary/5 to-brand-secondary/5 backdrop-blur-sm rounded-2xl border border-brand-primary/30 hover:border-brand-primary/50 transition-all duration-300">
                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <Calendar className="w-4 h-4 text-brand-primary" />
                            <time>
                              {dateObj
                                ? formatDate(article.published_date)
                                : "Unknown date"}
                            </time>
                          </div>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                          {article.title}
                        </h3>

                        {article.meta_description && (
                          <p className="text-gray-400 mb-4 line-clamp-2 leading-relaxed">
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
            </div>
          )}

          {(!author.articles || author.articles.length === 0) && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-400">
                No articles published yet by {author.name || "this author"}.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
