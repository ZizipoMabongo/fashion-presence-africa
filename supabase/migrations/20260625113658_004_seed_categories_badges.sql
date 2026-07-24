/*
# Fashion Presence Africa - Seed Categories and Badges
*/

INSERT INTO categories (name, description) VALUES
  ('Womenswear', 'Women clothing and fashion designs'),
  ('Menswear', 'Men clothing and fashion designs'),
  ('Accessories', 'Bags, jewelry, belts, and fashion accessories'),
  ('Footwear', 'Shoes, sandals, boots, and footwear designs'),
  ('Traditional', 'African traditional and cultural wear'),
  ('Streetwear', 'Urban street fashion and casual wear'),
  ('Luxury', 'High-end luxury fashion designs'),
  ('Sustainable', 'Eco-friendly and sustainable fashion')
ON CONFLICT (name) DO NOTHING;

INSERT INTO badges (name, description, icon) VALUES
  ('Rising Star', 'Emerging designer gaining recognition', 'star'),
  ('Featured SA Designer', 'Recognized by Fashion Presence Africa', 'award'),
  ('Top Creative', 'Outstanding creative vision and innovation', 'zap'),
  ('Most Purchased', 'Highest number of design purchases', 'trending-up'),
  ('Verified Designer', 'Identity and portfolio verified by platform', 'shield-check')
ON CONFLICT (name) DO NOTHING;
