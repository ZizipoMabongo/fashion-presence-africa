/*
# Fashion Presence Africa - Seed Designers and Companies

Seeds 25 designer records and 10 company records.
Uses valid UUIDs for all primary keys.
*/

INSERT INTO designers (id, profile_id, brand_name, bio, location, specialization, website, instagram, verification_status, featured, created_at) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', 'Thandi Nkosi Atelier', 'Award-winning designer specializing in contemporary African fusion wear. Featured in Vogue Africa and South African Fashion Week.', 'Cape Town', 'Womenswear, Traditional', 'https://thandinkosi.co.za', '@thandinkosi', 'verified', true, now() - interval '30 days'),
  ('a2222222-2222-2222-2222-222222222222', 'a2222222-2222-2222-2222-222222222222', 'Kabelo Mokoena Studio', 'Modern menswear designer with a focus on sustainable African fabrics and urban silhouettes.', 'Johannesburg', 'Menswear, Sustainable', 'https://kabelomokoena.co.za', '@kabelo_designs', 'verified', false, now() - interval '25 days'),
  ('a3333333-3333-3333-3333-333333333333', 'a3333333-3333-3333-3333-333333333333', 'Zara Abrahams Collection', 'Luxury accessories designer creating handcrafted leather goods and statement jewelry pieces.', 'Durban', 'Accessories, Luxury', 'https://zaraabrahams.co.za', '@zara_abrahams', 'verified', false, now() - interval '28 days'),
  ('a4444444-4444-4444-4444-444444444444', 'a4444444-4444-4444-4444-444444444444', 'David Khumalo Designs', 'Traditional wear designer preserving Zulu heritage through modern fashion interpretations.', 'Pretoria', 'Traditional, Menswear', 'https://davidkhumalo.co.za', '@davidkhumalo', 'verified', true, now() - interval '20 days'),
  ('a5555555-5555-5555-5555-555555555555', 'a5555555-5555-5555-5555-555555555555', 'Lerato Dlamini Fashion', 'Streetwear designer blending township culture with high fashion aesthetics.', 'Johannesburg', 'Streetwear, Womenswear', 'https://leratodlamini.co.za', '@lerato_dlamini', 'verified', false, now() - interval '22 days'),
  ('a6666666-6666-6666-6666-666666666666', 'a6666666-6666-6666-6666-666666666666', 'Sipho Ngcobo Creations', 'Footwear artisan creating handcrafted shoes using traditional African techniques and materials.', 'Gqeberha', 'Footwear, Traditional', 'https://siphon.gq', '@siphocreations', 'verified', false, now() - interval '18 days'),
  ('a7777777-7777-7777-7777-777777777777', 'a7777777-7777-7777-7777-777777777777', 'Amara Couture', 'High-end womenswear designer known for elegant evening gowns and bridal wear.', 'Cape Town', 'Womenswear, Luxury', 'https://amaracouture.co.za', '@amara_couture', 'verified', true, now() - interval '15 days'),
  ('a8888888-8888-8888-8888-888888888888', 'a8888888-8888-8888-8888-888888888888', 'Johan van der Merwe', 'Minimalist menswear designer focusing on clean lines and sustainable materials.', 'Bloemfontein', 'Menswear, Sustainable', 'https://johanvdm.co.za', '@johan_vdm', 'verified', false, now() - interval '12 days'),
  ('a9999999-9999-9999-9999-999999999999', 'a9999999-9999-9999-9999-999999999999', 'Naledi Selepe Studio', 'Accessory designer specializing in eco-friendly bags and upcycled jewelry.', 'Polokwane', 'Accessories, Sustainable', 'https://naledi.co.za', '@naledi_selepe', 'verified', false, now() - interval '10 days'),
  ('b1111111-1111-1111-1111-111111111111', 'b1111111-1111-1111-1111-111111111111', 'Ravi Pillay Designs', 'Traditional Indian-South African fusion wear designer.', 'Durban', 'Traditional, Womenswear', 'https://ravipillay.co.za', '@ravi_pillay', 'verified', false, now() - interval '8 days'),
  ('b2222222-2222-2222-2222-222222222222', 'b2222222-2222-2222-2222-222222222222', 'Fatima Hassan Atelier', 'Luxury modest fashion designer creating elegant abayas and kaftans.', 'Cape Town', 'Womenswear, Luxury', 'https://fatimahassan.co.za', '@fatima_atelier', 'pending', false, now() - interval '5 days'),
  ('b3333333-3333-3333-3333-333333333333', 'b3333333-3333-3333-3333-333333333333', 'Tumi Molefe Streetwear', 'Urban streetwear brand inspired by Pretoria youth culture.', 'Pretoria', 'Streetwear', 'https://tumistreet.co.za', '@tumi_molefe', 'pending', false, now() - interval '4 days'),
  ('b4444444-4444-4444-4444-444444444444', 'b4444444-4444-4444-4444-444444444444', 'Chris Adams Footwear', 'Athletic and casual footwear designer with African-inspired patterns.', 'Johannesburg', 'Footwear, Streetwear', 'https://chrisadams.co.za', '@chrisadams', 'pending', false, now() - interval '3 days'),
  ('b5555555-5555-5555-5555-555555555555', 'b5555555-5555-5555-5555-555555555555', 'Nomsa Mthembu Fashion', 'Traditional Ndebele-inspired contemporary wear designer.', 'Kimberley', 'Traditional, Womenswear', 'https://nomsamthembu.co.za', '@nomsa_mthembu', 'verified', false, now() - interval '6 days'),
  ('b6666666-6666-6666-6666-666666666666', 'b6666666-6666-6666-6666-666666666666', 'Peter Mabena Collection', 'Menswear designer focusing on business and formal African attire.', 'Mbombela', 'Menswear, Traditional', 'https://petermabena.co.za', '@peter_mabena', 'verified', false, now() - interval '7 days'),
  ('b7777777-7777-7777-7777-777777777777', 'b7777777-7777-7777-7777-777777777777', 'Grace Okafor Designs', 'Afro-futurist fashion designer blending technology with African textiles.', 'Johannesburg', 'Womenswear, Streetwear', 'https://graceokafor.co.za', '@grace_okafor', 'pending', false, now() - interval '2 days'),
  ('b8888888-8888-8888-8888-888888888888', 'b8888888-8888-8888-8888-888888888888', 'Bongani Zulu Studio', 'Luxury accessories and leather goods designer.', 'Durban', 'Accessories, Luxury', 'https://bonganizulu.co.za', '@bongani_zulu', 'pending', false, now() - interval '1 day'),
  ('b9999999-9999-9999-9999-999999999999', 'b9999999-9999-9999-9999-999999999999', 'Catherine Smith Designs', 'Sustainable fashion pioneer using hemp and organic cotton.', 'Cape Town', 'Sustainable, Womenswear', 'https://catherinesmith.co.za', '@catherine_smith', 'pending', false, now() - interval '1 day'),
  ('c1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 'Mpho Ramokgopa Wear', 'Contemporary menswear with Setswana influences.', 'Pretoria', 'Menswear, Traditional', 'https://mphoramokgopa.co.za', '@mpho_wear', 'pending', false, now()),
  ('c2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', 'Aisha Patel Couture', 'Indo-African fusion designer specializing in bridal and occasion wear.', 'Durban', 'Womenswear, Traditional', 'https://aishapatel.co.za', '@aisha_patels', 'pending', false, now()),
  ('c3333333-3333-3333-3333-333333333333', 'c3333333-3333-3333-3333-333333333333', 'Dumisani Ndlovu Fashion', 'Streetwear and activewear designer from Durban.', 'Durban', 'Streetwear, Footwear', 'https://dumisani.co.za', '@dumisani_ndlovu', 'pending', false, now()),
  ('c4444444-4444-4444-4444-444444444444', 'c4444444-4444-4444-4444-444444444444', 'Sarah Johnson Studio', 'Minimalist sustainable fashion designer.', 'Cape Town', 'Sustainable, Womenswear', 'https://sarahjohnson.co.za', '@sarah_johnson', 'pending', false, now()),
  ('c5555555-5555-5555-5555-555555555555', 'c5555555-5555-5555-5555-555555555555', 'Themba Nkosi Designs', 'Traditional Zulu beadwork and modern fashion fusion.', 'Johannesburg', 'Traditional, Accessories', 'https://thembankosi.co.za', '@themba_nkosi', 'pending', false, now()),
  ('c6666666-6666-6666-6666-666666666666', 'c6666666-6666-6666-6666-666666666666', 'Lebo Kgosi Fashion', 'Youth-focused streetwear brand from Bloemfontein.', 'Bloemfontein', 'Streetwear', 'https://lebokgosi.co.za', '@lebo_kgosi', 'pending', false, now()),
  ('c7777777-7777-7777-7777-777777777777', 'c7777777-7777-7777-7777-777777777777', 'Yvonne Mokoena Atelier', 'Elegant womenswear with Shangaan cultural influences.', 'Gqeberha', 'Womenswear, Traditional', 'https://yvonnemokoena.co.za', '@yvonne_mokoena', 'pending', false, now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO companies (id, profile_id, company_name, industry, website, contact_person, created_at) VALUES
  ('d1111111-1111-1111-1111-111111111111', 'd1111111-1111-1111-1111-111111111111', 'Woolworths SA', 'Retail', 'https://woolworths.co.za', 'James Peterson', now() - interval '20 days'),
  ('d2222222-2222-2222-2222-222222222222', 'd2222222-2222-2222-2222-222222222222', 'Edgars Fashion', 'Retail', 'https://edgars.co.za', 'Michelle du Toit', now() - interval '18 days'),
  ('d3333333-3333-3333-3333-333333333333', 'd3333333-3333-3333-3333-333333333333', 'Truworths Manufacturing', 'Manufacturing', 'https://truworths.co.za', 'Robert Chang', now() - interval '15 days'),
  ('d4444444-4444-4444-4444-444444444444', 'd4444444-4444-4444-4444-444444444444', 'Markham Brands', 'Retail', 'https://markham.co.za', 'Linda Mabaso', now() - interval '12 days'),
  ('d5555555-5555-5555-5555-555555555555', 'd5555555-5555-5555-5555-555555555555', 'African Fashion Fund', 'Investment', 'https://aff.co.za', 'Mark Viljoen', now() - interval '10 days'),
  ('d6666666-6666-6666-6666-666666666666', 'd6666666-6666-6666-6666-666666666666', 'Boutique 42', 'Boutique', 'https://boutique42.co.za', 'Patricia Nkosi', now() - interval '8 days'),
  ('d7777777-7777-7777-7777-777777777777', 'd7777777-7777-7777-7777-777777777777', 'House of Fashion', 'Fashion House', 'https://houseoffashion.co.za', 'Andre Pretorius', now() - interval '6 days'),
  ('d8888888-8888-8888-8888-888888888888', 'd8888888-8888-8888-8888-888888888888', 'Nadia Textiles', 'Textiles', 'https://nadtextiles.co.za', 'Nadia Ismail', now() - interval '4 days'),
  ('d9999999-9999-9999-9999-999999999999', 'd9999999-9999-9999-9999-999999999999', 'Retail Group SA', 'Retail', 'https://retailgroup.co.za', 'Steven Moloi', now() - interval '2 days'),
  ('e1111111-1111-1111-1111-111111111111', 'e1111111-1111-1111-1111-111111111111', 'Luxury Brands Africa', 'Luxury', 'https://luxurybrands.co.za', 'Angela Naidoo', now() - interval '1 day')
ON CONFLICT (id) DO NOTHING;

-- Award badges to verified designers
INSERT INTO designer_badges (designer_id, badge_id) VALUES
  ('a1111111-1111-1111-1111-111111111111', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a2222222-2222-2222-2222-222222222222', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a3333333-3333-3333-3333-333333333333', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a4444444-4444-4444-4444-444444444444', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a5555555-5555-5555-5555-555555555555', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a6666666-6666-6666-6666-666666666666', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a7777777-7777-7777-7777-777777777777', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a8888888-8888-8888-8888-888888888888', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a9999999-9999-9999-9999-999999999999', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('b1111111-1111-1111-1111-111111111111', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('b5555555-5555-5555-5555-555555555555', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('b6666666-6666-6666-6666-666666666666', (SELECT id FROM badges WHERE name = 'Verified Designer')),
  ('a1111111-1111-1111-1111-111111111111', (SELECT id FROM badges WHERE name = 'Featured SA Designer')),
  ('a4444444-4444-4444-4444-444444444444', (SELECT id FROM badges WHERE name = 'Featured SA Designer')),
  ('a7777777-7777-7777-7777-777777777777', (SELECT id FROM badges WHERE name = 'Featured SA Designer'))
ON CONFLICT (designer_id, badge_id) DO NOTHING;

-- Insert featured spotlight
INSERT INTO featured_spotlights (designer_id, headline, bio_highlight, achievements, is_active, created_at) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'Designer of the Month', 'Thandi Nkosi has revolutionized African fashion with her contemporary fusion approach, blending traditional patterns with modern silhouettes.', ARRAY['Vogue Africa Feature 2024', 'South African Fashion Week Winner', 'International Design Award Nominee'], true, now() - interval '5 days')
ON CONFLICT DO NOTHING;
