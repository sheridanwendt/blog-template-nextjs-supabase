interface ArticleContentProps {
  htmlContent: string;
}

export default function ArticleContent({ htmlContent }: ArticleContentProps) {
  return (
    <div
      className="blog-content prose prose-invert prose-lg max-w-none
        prose-headings:text-white prose-headings:font-bold
        prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:gradient-text-cyan-green
        prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
        prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-6
        prose-a:text-brand-primary prose-a:no-underline hover:prose-a:text-brand-secondary
        prose-strong:text-white prose-strong:font-semibold
        prose-ul:text-gray-300 prose-ol:text-gray-300
        prose-li:mb-2
        prose-code:text-brand-secondary prose-code:bg-brand-primary/10 prose-code:px-2 prose-code:py-1 prose-code:rounded
        prose-blockquote:border-l-4 prose-blockquote:border-brand-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-400"
      dangerouslySetInnerHTML={{ __html: htmlContent || "" }}
    />
  );
}
