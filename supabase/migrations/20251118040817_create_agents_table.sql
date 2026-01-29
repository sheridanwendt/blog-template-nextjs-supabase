/*
  # Create AI Agents Table

  ## Purpose
  This migration creates the foundation for storing AI Agent content in a scalable, 
  maintainable way. Instead of having 13+ separate page files, we use one dynamic 
  template that pulls content from this database table.

  ## 1. New Tables
    - `agents`
      - `id` (uuid, primary key) - Unique identifier for each agent
      - `slug` (text, unique, indexed) - URL-friendly identifier (e.g., 'ai-sales-coach')
      - `title` (text) - Display name of the agent (e.g., 'AI Sales Coach')
      - `short_description` (text) - 1-2 sentence summary
      - `tagline` (text, nullable) - Punchy value proposition
      - `capabilities` (text) - High-level functional overview
      - `key_features` (jsonb) - Array of specific features/abilities
      - `use_cases` (jsonb) - Array of scenarios where agent adds value
      - `pricing` (text, nullable) - Pricing information if applicable
      - `meta_title` (text) - SEO page title
      - `meta_description` (text) - SEO meta description
      - `is_published` (boolean) - Whether agent page is live
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  ## 2. Security
    - Enable RLS on `agents` table
    - Add policy for public read access to published agents only
    - Future: Can add authenticated-only policies for admin content management

  ## 3. Indexes
    - Index on `slug` for fast lookups by URL parameter
    - Index on `is_published` for filtering published agents

  ## 4. Important Notes
    - JSON fields (key_features, use_cases) allow flexible content structure
    - All agents default to published (is_published = true)
    - Updated_at automatically updates on row changes via trigger
*/

CREATE TABLE IF NOT EXISTS agents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  short_description text NOT NULL,
  tagline text,
  capabilities text NOT NULL,
  key_features jsonb NOT NULL DEFAULT '[]'::jsonb,
  use_cases jsonb NOT NULL DEFAULT '[]'::jsonb,
  pricing text,
  meta_title text NOT NULL,
  meta_description text NOT NULL,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_agents_slug ON agents(slug);
CREATE INDEX IF NOT EXISTS idx_agents_published ON agents(is_published);

ALTER TABLE agents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published agents"
  ON agents
  FOR SELECT
  USING (is_published = true);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_agents_updated_at BEFORE UPDATE ON agents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
