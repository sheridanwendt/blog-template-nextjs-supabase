interface ArticleContentProps {
  htmlContent: string;
}

export default function ArticleContent({ htmlContent }: ArticleContentProps) {
  return (
    <div
      className="blog-content prose prose-lg max-w-none
        prose-headings:text-brand-secondary prose-headings:font-bold
        prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
        prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
        prose-p:text-brand-text-secondary prose-p:leading-relaxed prose-p:mb-6
        prose-a:text-brand-primary prose-a:no-underline hover:prose-a:text-brand-primary/80
        prose-strong:text-brand-secondary prose-strong:font-semibold
        prose-ul:text-brand-text-secondary prose-ol:text-brand-text-secondary
        prose-li:mb-2
        prose-code:text-brand-primary prose-code:bg-brand-primary/10 prose-code:px-2 prose-code:py-1 prose-code:rounded
        prose-blockquote:border-l-4 prose-blockquote:border-brand-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-brand-text-secondary"
      dangerouslySetInnerHTML={{ __html: htmlContent || "" }}
    />
  );
}
