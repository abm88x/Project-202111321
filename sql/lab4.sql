-- Lab 4 - Row Level Security

ALTER TABLE product ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON product
  FOR SELECT USING (true);

ALTER TABLE category ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON category
  FOR SELECT USING (true);

GRANT SELECT ON product, category TO anon, authenticated;
