/*
# Fashion Presence Africa - Seed Profiles, Designers, and Companies

Seeds all 25 designers, 10 companies, and 1 admin profile.
Uses valid UUIDs for all primary keys.
*/

-- Insert designer profiles
INSERT INTO profiles (id, full_name, email, role, verified, created_at) VALUES
  ('a1111111-1111-1111-1111-111111111111', 'Thandi Nkosi', 'designer@fashionpresence.africa', 'designer', true, now() - interval '30 days'),
  ('a2222222-2222-2222-2222-222222222222', 'Kabelo Mokoena', 'kabelo@design.co.za', 'designer', true, now() - interval '25 days'),
  ('a3333333-3333-3333-3333-333333333333', 'Zara Abrahams', 'zara@fashion.co.za', 'designer', true, now() - interval '28 days'),
  ('a4444444-4444-4444-4444-444444444444', 'David Khumalo', 'david@designs.co.za', 'designer', true, now() - interval '20 days'),
  ('a5555555-5555-5555-5555-555555555555', 'Lerato Dlamini', 'lerato@style.co.za', 'designer', true, now() - interval '22 days'),
  ('a6666666-6666-6666-6666-666666666666', 'Sipho Ngcobo', 'sipho@threads.co.za', 'designer', true, now() - interval '18 days'),
  ('a7777777-7777-7777-7777-777777777777', 'Amara Petersen', 'amara@couture.co.za', 'designer', true, now() - interval '15 days'),
  ('a8888888-8888-8888-8888-888888888888', 'Johan van der Merwe', 'johan@fashion.co.za', 'designer', true, now() - interval '12 days'),
  ('a9999999-9999-9999-9999-999999999999', 'Naledi Selepe', 'naledi@designs.co.za', 'designer', true, now() - interval '10 days'),
  ('b1111111-1111-1111-1111-111111111111', 'Ravi Pillay', 'ravi@threads.co.za', 'designer', true, now() - interval '8 days'),
  ('b2222222-2222-2222-2222-222222222222', 'Fatima Hassan', 'fatima@couture.co.za', 'designer', false, now() - interval '5 days'),
  ('b3333333-3333-3333-3333-333333333333', 'Tumi Molefe', 'tumi@style.co.za', 'designer', false, now() - interval '4 days'),
  ('b4444444-4444-4444-4444-444444444444', 'Chris Adams', 'chris@designs.co.za', 'designer', false, now() - interval '3 days'),
  ('b5555555-5555-5555-5555-555555555555', 'Nomsa Mthembu', 'nomsa@fashion.co.za', 'designer', true, now() - interval '6 days'),
  ('b6666666-6666-6666-6666-666666666666', 'Peter Mabena', 'peter@threads.co.za', 'designer', true, now() - interval '7 days'),
  ('b7777777-7777-7777-7777-777777777777', 'Grace Okafor', 'grace@couture.co.za', 'designer', false, now() - interval '2 days'),
  ('b8888888-8888-8888-8888-888888888888', 'Bongani Zulu', 'bongani@style.co.za', 'designer', false, now() - interval '1 day'),
  ('b9999999-9999-9999-9999-999999999999', 'Catherine Smith', 'catherine@designs.co.za', 'designer', false, now() - interval '1 day'),
  ('c1111111-1111-1111-1111-111111111111', 'Mpho Ramokgopa', 'mpho@fashion.co.za', 'designer', false, now()),
  ('c2222222-2222-2222-2222-222222222222', 'Aisha Patel', 'aisha@threads.co.za', 'designer', false, now()),
  ('c3333333-3333-3333-3333-333333333333', 'Dumisani Ndlovu', 'dumisani@couture.co.za', 'designer', false, now()),
  ('c4444444-4444-4444-4444-444444444444', 'Sarah Johnson', 'sarah@style.co.za', 'designer', false, now()),
  ('c5555555-5555-5555-5555-555555555555', 'Themba Nkosi', 'themba@designs.co.za', 'designer', false, now()),
  ('c6666666-6666-6666-6666-666666666666', 'Lebo Kgosi', 'lebo@fashion.co.za', 'designer', false, now()),
  ('c7777777-7777-7777-7777-777777777777', 'Yvonne Mokoena', 'yvonne@threads.co.za', 'designer', false, now())
ON CONFLICT (id) DO NOTHING;

-- Insert company profiles
INSERT INTO profiles (id, full_name, email, role, verified, created_at) VALUES
  ('d1111111-1111-1111-1111-111111111111', 'James Peterson', 'company@fashionpresence.africa', 'company', true, now() - interval '20 days'),
  ('d2222222-2222-2222-2222-222222222222', 'Michelle du Toit', 'michelle@retail.co.za', 'company', true, now() - interval '18 days'),
  ('d3333333-3333-3333-3333-333333333333', 'Robert Chang', 'robert@manufacturing.co.za', 'company', true, now() - interval '15 days'),
  ('d4444444-4444-4444-4444-444444444444', 'Linda Mabaso', 'linda@brand.co.za', 'company', true, now() - interval '12 days'),
  ('d5555555-5555-5555-5555-555555555555', 'Mark Viljoen', 'mark@investment.co.za', 'company', true, now() - interval '10 days'),
  ('d6666666-6666-6666-6666-666666666666', 'Patricia Nkosi', 'patricia@boutique.co.za', 'company', false, now() - interval '8 days'),
  ('d7777777-7777-7777-7777-777777777777', 'Andre Pretorius', 'andre@fashionhouse.co.za', 'company', true, now() - interval '6 days'),
  ('d8888888-8888-8888-8888-888888888888', 'Nadia Ismail', 'nadia@textiles.co.za', 'company', false, now() - interval '4 days'),
  ('d9999999-9999-9999-9999-999999999999', 'Steven Moloi', 'steven@retailgroup.co.za', 'company', false, now() - interval '2 days'),
  ('e1111111-1111-1111-1111-111111111111', 'Angela Naidoo', 'angela@luxury.co.za', 'company', false, now() - interval '1 day')
ON CONFLICT (id) DO NOTHING;

-- Insert admin profile
INSERT INTO profiles (id, full_name, email, role, verified, created_at) VALUES
  ('f1111111-1111-1111-1111-111111111111', 'Platform Administrator', 'admin@fashionpresence.africa', 'admin', true, now() - interval '60 days')
ON CONFLICT (id) DO NOTHING;
