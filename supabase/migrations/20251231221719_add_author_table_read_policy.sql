CREATE POLICY "Anyone can read authors"
  ON authors
  FOR SELECT
  USING (true);