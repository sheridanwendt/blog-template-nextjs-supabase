-- Add author_id column to blog_articles table
ALTER TABLE public.blog_articles
ADD COLUMN author_id integer;

-- Add foreign key constraint to reference authors table
ALTER TABLE public.blog_articles
ADD CONSTRAINT fk_blog_articles_author
FOREIGN KEY (author_id) REFERENCES public.authors(uuid)
ON DELETE SET NULL;

-- Create index for faster lookups by author
CREATE INDEX idx_blog_articles_author_id ON public.blog_articles(author_id);

-- Add comment for documentation
COMMENT ON COLUMN public.blog_articles.author_id IS 'References the author of this blog article';

