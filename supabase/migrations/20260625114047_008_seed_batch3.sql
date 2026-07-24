/*
# Fashion Presence Africa - Seed Designs Batch 3
*/

INSERT INTO designs (designer_id, title, description, category_id, rights_type, exclusive_price, non_exclusive_price, views, saves, purchases, status, featured, created_at) VALUES
('a1111111-1111-1111-1111-111111111111', 'African Rose Gown', 'Gown inspired by African roses with delicate floral patterns.', '28b786b8-e49a-46b1-ba99-0e2c0f8c358c', 'both', 42000, 14000, 245, 18, 2, 'approved', false, now() - interval '5 days'),
('a2222222-2222-2222-2222-222222222222', 'Urban Warrior Jacket', 'Jacket inspired by African warrior culture with modern styling.', 'de4ad7e1-8160-4f03-b579-8e9eb85c9de6', 'both', 38000, 13000, 198, 14, 1, 'approved', false, now() - interval '4 days'),
('a3333333-3333-3333-3333-333333333333', 'Pearl Drop Collection', 'Collection of pearl drop accessories inspired by ocean pearls.', '2a1b8bb8-c0ad-4089-b5be-ef1388653c5d', 'both', 28000, 9500, 167, 12, 1, 'approved', false, now() - interval '3 days'),
('a4444444-4444-4444-4444-444444444444', 'Zulu King Collection', 'Collection inspired by Zulu royal heritage.', '5a5af28c-2fc2-4c74-9c9d-a59e6509560e', 'both', 55000, 18000, 267, 20, 2, 'approved', false, now() - interval '2 days'),
('a5555555-5555-5555-5555-555555555555', 'Township Queen Dress', 'Dress celebrating township culture and feminine power.', '28b786b8-e49a-46b1-ba99-0e2c0f8c358c', 'both', 32000, 11000, 223, 16, 2, 'approved', false, now() - interval '1 day'),
('a6666666-6666-6666-6666-666666666666', 'African Safari Collection', 'Footwear collection inspired by African safari landscapes.', 'ce124f28-4cce-4894-9c24-ddf4d1f293fa', 'both', 35000, 12000, 189, 14, 1, 'approved', false, now() - interval '1 day'),
('a7777777-7777-7777-7777-777777777777', 'Diamond Dust Gown', 'Luxury gown featuring crystal embellishments like diamond dust.', '95b3770a-a1a7-4f5d-a651-e028265996aa', 'both', 95000, 32000, 445, 32, 4, 'approved', false, now()),
('a8888888-8888-8888-8888-888888888888', 'Earth Tone Collection', 'Sustainable collection in earth tones inspired by African landscapes.', '26765b64-2edb-4710-8eef-8eb81827d006', 'both', 32000, 11000, 156, 11, 1, 'approved', false, now()),
('a9999999-9999-9999-9999-999999999999', 'Ocean Wave Collection', 'Accessories collection inspired by ocean waves.', '2a1b8bb8-c0ad-4089-b5be-ef1388653c5d', 'both', 22000, 7500, 145, 10, 1, 'approved', false, now()),
('b1111111-1111-1111-1111-111111111111', 'Durban Spice Collection', 'Collection inspired by Durban spice markets.', '5a5af28c-2fc2-4c74-9c9d-a59e6509560e', 'both', 38000, 13000, 189, 14, 1, 'approved', false, now()),
('b2222222-2222-2222-2222-222222222222', 'Modest Chic Collection', 'Chic modest fashion collection. Stylish and respectful.', '95b3770a-a1a7-4f5d-a651-e028265996aa', 'both', 55000, 18000, 189, 14, 0, 'pending', false, now()),
('b3333333-3333-3333-3333-333333333333', 'Pretoria Innovation Collection', 'Innovative streetwear collection from Pretoria.', 'b0b2f5e6-f229-489f-8dd4-47c5da395374', 'both', 25000, 8500, 167, 12, 0, 'pending', false, now()),
('b4444444-4444-4444-4444-444444444444', 'Sneaker Culture Vol 2', 'Second volume of African sneaker culture.', 'ce124f28-4cce-4894-9c24-ddf4d1f293fa', 'both', 45000, 15000, 223, 16, 1, 'pending', false, now()),
('b5555555-5555-5555-5555-555555555555', 'Ndebele Art Collection', 'Art collection featuring Ndebele artistic traditions.', '5a5af28c-2fc2-4c74-9c9d-a59e6509560e', 'both', 55000, 18000, 267, 20, 2, 'approved', false, now()),
('b6666666-6666-6666-6666-666666666666', 'Business Casual Collection', 'Casual business collection with African flair.', 'de4ad7e1-8160-4f03-b579-8e9eb85c9de6', 'both', 38000, 13000, 198, 14, 1, 'approved', false, now()),
('b7777777-7777-7777-7777-777777777777', 'Afro-Tech Collection', 'Technology-inspired African fashion collection.', '28b786b8-e49a-46b1-ba99-0e2c0f8c358c', 'both', 75000, 25000, 145, 10, 0, 'pending', false, now()),
('b8888888-8888-8888-8888-888888888888', 'Artisan Leather Collection', 'Handcrafted artisan leather collection.', '2a1b8bb8-c0ad-4089-b5be-ef1388653c5d', 'both', 45000, 15000, 178, 13, 0, 'pending', false, now()),
('b9999999-9999-9999-9999-999999999999', 'Eco Warrior Collection', 'Sustainable collection for eco warriors.', '26765b64-2edb-4710-8eef-8eb81827d006', 'both', 32000, 11000, 156, 11, 0, 'pending', false, now()),
('c1111111-1111-1111-1111-111111111111', 'Setswana Modern Collection', 'Modern collection with Setswana influences.', 'de4ad7e1-8160-4f03-b579-8e9eb85c9de6', 'both', 45000, 15000, 189, 14, 0, 'pending', false, now()),
('c2222222-2222-2222-2222-222222222222', 'Unity Collection', 'Collection celebrating unity in diversity.', '28b786b8-e49a-46b1-ba99-0e2c0f8c358c', 'both', 68000, 23000, 312, 23, 0, 'pending', false, now()),
('c3333333-3333-3333-3333-333333333333', 'Durban Lifestyle Collection', 'Lifestyle collection for Durban living.', 'b0b2f5e6-f229-489f-8dd4-47c5da395374', 'both', 22000, 7500, 167, 12, 0, 'pending', false, now()),
('c4444444-4444-4444-4444-444444444444', 'Green Fashion Collection', 'Green fashion collection using sustainable practices.', '26765b64-2edb-4710-8eef-8eb81827d006', 'both', 38000, 13000, 145, 10, 0, 'pending', false, now()),
('c5555555-5555-5555-5555-555555555555', 'Zulu Heritage Accessories', 'Accessories collection celebrating Zulu heritage.', '2a1b8bb8-c0ad-4089-b5be-ef1388653c5d', 'both', 28000, 9500, 223, 16, 0, 'pending', false, now()),
('c6666666-6666-6666-6666-666666666666', 'Bloemfontein Street Collection', 'Street collection from Bloemfontein.', 'b0b2f5e6-f229-489f-8dd4-47c5da395374', 'both', 18000, 6000, 156, 11, 0, 'pending', false, now()),
('c7777777-7777-7777-7777-777777777777', 'Shangaan Grace Collection', 'Graceful collection inspired by Shangaan traditions.', '28b786b8-e49a-46b1-ba99-0e2c0f8c358c', 'both', 55000, 18000, 198, 14, 0, 'pending', false, now());
