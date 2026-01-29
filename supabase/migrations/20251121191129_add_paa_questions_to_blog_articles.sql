/*
  # Add PAA_Questions Column to Blog Articles

  1. Changes
    - Add `paa_questions` column to `blog_articles` table
      - Type: JSONB for flexible storage of question-answer pairs
      - Default: Empty array
      - Purpose: Store People Also Ask (PAA) questions and answers for FAQPage Schema generation

  2. Notes
    - Uses JSONB for better query performance and indexing capabilities
    - Default empty array ensures no null values
    - Column supports AEO (Answer Engine Optimization) via structured FAQ data
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_articles' AND column_name = 'paa_questions'
  ) THEN
    ALTER TABLE blog_articles ADD COLUMN paa_questions JSONB DEFAULT '[]'::jsonb;
  END IF;
END $$;