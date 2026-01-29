/*
  # Remove Pricing Column from Agents Table

  ## Purpose
  Remove the pricing column from the agents table as pricing information
  will be handled differently or not displayed on agent pages.

  ## Changes
    - Drop the `pricing` column from the `agents` table

  ## Important Notes
    - This operation will not fail if the column doesn't exist (using IF EXISTS)
    - Any existing pricing data will be permanently deleted
    - Frontend code may need updates to handle missing pricing field
*/

ALTER TABLE agents DROP COLUMN IF EXISTS pricing;
