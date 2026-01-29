/*
  # Fix Security Issues

  ## Changes Made
  
  1. **Remove Unused Index**
     - Drop `idx_agents_published` index as it's not being used
     - The `agents_slug_key` unique index already handles slug lookups efficiently
     - Our queries filter by `is_published` but with small dataset, table scan is acceptable
  
  2. **Fix Function Search Path Security**
     - Add `SET search_path = ''` to `update_updated_at_column` function
     - This prevents search path injection attacks by ensuring the function
       only uses fully qualified object names
     - Makes the function security definer safe by eliminating mutable search path
  
  ## Security Impact
  - Eliminates unused index overhead
  - Hardens function against search path manipulation attacks
  - Follows PostgreSQL security best practices for trigger functions
*/

-- Drop unused index
DROP INDEX IF EXISTS idx_agents_published;

-- Recreate function with secure search_path
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql
SET search_path = '';
