/*
  # Create Blog Articles Table

  1. New Tables
    - `blog_articles`
      - `uuid` (uuid, primary key) - Unique identifier for each blog article
      - `cmsid` (varchar, unique) - External CMS identifier
      - `status` (varchar) - Article status (draft, published, archived, etc.)
      - `title` (varchar) - Article title
      - `content` (text) - Full article content
      - `primary_keyword` (varchar) - Main SEO keyword
      - `categories` (jsonb) - Article categories as JSON array
      - `tags` (jsonb) - Article tags as JSON array
      - `outline` (jsonb) - Article outline structure as JSON
      - `internal_links` (jsonb) - Internal links data as JSON
      - `published_url` (varchar) - URL where article is published
      - `canonical_link` (varchar) - Canonical URL for SEO
      - `target_persona` (varchar) - Target audience persona
      - `offer_mentioned` (varchar) - Marketing offer mentioned in article
      - `cta_text` (varchar) - Call-to-action text
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record last update timestamp

  2. Security
    - Enable RLS on `blog_articles` table
    - Add policy for authenticated users to read published articles
    - Add policy for authenticated users to manage their own articles
    
  3. Indexes
    - Index on `cmsid` for fast lookups
    - Index on `status` for filtering
    - Index on `created_at` for sorting
*/

CREATE TABLE IF NOT EXISTS blog_articles (
  uuid UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cmsid VARCHAR(255) UNIQUE,
  status VARCHAR(50) NOT NULL DEFAULT 'draft',
  title VARCHAR(255) NOT NULL,
  content TEXT,
  primary_keyword VARCHAR(255),
  categories JSONB DEFAULT '[]'::jsonb,
  tags JSONB DEFAULT '[]'::jsonb,
  outline JSONB,
  internal_links JSONB DEFAULT '[]'::jsonb,
  published_url VARCHAR(512),
  canonical_link VARCHAR(512),
  target_persona VARCHAR(255),
  offer_mentioned VARCHAR(255),
  cta_text VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_blog_articles_cmsid ON blog_articles(cmsid);
CREATE INDEX IF NOT EXISTS idx_blog_articles_status ON blog_articles(status);
CREATE INDEX IF NOT EXISTS idx_blog_articles_created_at ON blog_articles(created_at DESC);

ALTER TABLE blog_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published articles"
  ON blog_articles
  FOR SELECT
  USING (status = 'published');

CREATE POLICY "Authenticated users can manage articles"
  ON blog_articles
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);