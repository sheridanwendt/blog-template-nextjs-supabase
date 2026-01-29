-- Add author_slug column as a generated column
-- Note: This approach is simpler but doesn't automatically handle uniqueness conflicts.
-- If two authors have names that slugify to the same value, you'll need to handle
-- uniqueness at the application level or use a trigger-based approach instead.
ALTER TABLE public.authors
ADD COLUMN author_slug TEXT NOT NULL UNIQUE GENERATED ALWAYS AS (slugify(name)) STORED;

-- Create index for faster lookups by slug
CREATE INDEX IF NOT EXISTS idx_authors_author_slug ON public.authors(author_slug);

-- Add comment for documentation
COMMENT ON COLUMN public.authors.author_slug IS 'URL-friendly slug generated from author name using slugify function';

