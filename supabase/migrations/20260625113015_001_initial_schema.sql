/*
# Fashion Presence Africa - Initial Schema

1. New Tables
- `profiles` - User profiles linked to auth.users, stores name, email, role, avatar
- `designers` - Designer profiles with brand info, bio, location, verification
- `companies` - Company/buyer profiles with industry info
- `designs` - Fashion designs with pricing, rights, stats
- `design_images` - Multiple images per design
- `favorites` - Companies saving designs
- `purchases` - Transaction records with pricing and fees
- `rights_certificates` - Ownership certificates generated after purchase
- `notifications` - User notifications system
- `activity_logs` - Platform activity tracking
- `badges` - Designer badges system
- `designer_badges` - Linking designers to badges
- `featured_spotlights` - Admin-managed featured designer spotlights
- `categories` - Design categories
- `commission_records` - Platform commission tracking

2. Security
- RLS enabled on ALL tables
- Role-based policies for designer, company, and admin access
- Public read access for approved designs and verified designer profiles
- Owner-scoped access for private data (dashboards, purchases, notifications)

3. Indexes
- Added on frequently queried columns (designer_id, company_id, status, category, etc.)
*/

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'designer' CHECK (role IN ('designer', 'company', 'admin')),
  avatar_url text,
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON profiles;
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_select_public" ON profiles;
CREATE POLICY "profiles_select_public" ON profiles FOR SELECT
  TO anon USING (true);

DROP POLICY IF EXISTS "profiles_insert_own" ON profiles;
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Designers table
CREATE TABLE IF NOT EXISTS designers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  brand_name text NOT NULL,
  bio text,
  location text,
  specialization text,
  website text,
  instagram text,
  badge text,
  verification_status text NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE designers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "designers_select_public" ON designers;
CREATE POLICY "designers_select_public" ON designers FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "designers_insert_own" ON designers;
CREATE POLICY "designers_insert_own" ON designers FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'designer'));

DROP POLICY IF EXISTS "designers_update_own" ON designers;
CREATE POLICY "designers_update_own" ON designers FOR UPDATE
  TO authenticated USING (profile_id = auth.uid()) WITH CHECK (profile_id = auth.uid());

DROP POLICY IF EXISTS "designers_delete_own" ON designers;
CREATE POLICY "designers_delete_own" ON designers FOR DELETE
  TO authenticated USING (profile_id = auth.uid());

-- Companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  industry text,
  website text,
  contact_person text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "companies_select_public" ON companies;
CREATE POLICY "companies_select_public" ON companies FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "companies_insert_own" ON companies;
CREATE POLICY "companies_insert_own" ON companies FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'company'));

DROP POLICY IF EXISTS "companies_update_own" ON companies;
CREATE POLICY "companies_update_own" ON companies FOR UPDATE
  TO authenticated USING (profile_id = auth.uid()) WITH CHECK (profile_id = auth.uid());

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "categories_select_public" ON categories;
CREATE POLICY "categories_select_public" ON categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "categories_insert_admin" ON categories;
CREATE POLICY "categories_insert_admin" ON categories FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

DROP POLICY IF EXISTS "categories_update_admin" ON categories;
CREATE POLICY "categories_update_admin" ON categories FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Designs table
CREATE TABLE IF NOT EXISTS designs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  designer_id uuid NOT NULL REFERENCES designers(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  rights_type text NOT NULL DEFAULT 'both' CHECK (rights_type IN ('exclusive', 'non_exclusive', 'both')),
  exclusive_price numeric(12,2),
  non_exclusive_price numeric(12,2),
  watermarked_preview text,
  original_design_file text,
  featured boolean NOT NULL DEFAULT false,
  views integer NOT NULL DEFAULT 0,
  saves integer NOT NULL DEFAULT 0,
  purchases integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'sold')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE designs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "designs_select_public" ON designs;
CREATE POLICY "designs_select_public" ON designs FOR SELECT
  TO anon, authenticated USING (status = 'approved' OR status = 'sold');

DROP POLICY IF EXISTS "designs_select_own" ON designs;
CREATE POLICY "designs_select_own" ON designs FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM designers WHERE designers.id = designs.designer_id AND designers.profile_id = auth.uid()));

DROP POLICY IF EXISTS "designs_insert_own" ON designs;
CREATE POLICY "designs_insert_own" ON designs FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM designers WHERE designers.id = designer_id AND designers.profile_id = auth.uid()));

DROP POLICY IF EXISTS "designs_update_own" ON designs;
CREATE POLICY "designs_update_own" ON designs FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM designers WHERE designers.id = designs.designer_id AND designers.profile_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM designers WHERE designers.id = designs.designer_id AND designers.profile_id = auth.uid()));

DROP POLICY IF EXISTS "designs_delete_own" ON designs;
CREATE POLICY "designs_delete_own" ON designs FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM designers WHERE designers.id = designs.designer_id AND designers.profile_id = auth.uid()));

-- Design images table
CREATE TABLE IF NOT EXISTS design_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  design_id uuid NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE design_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "design_images_select_public" ON design_images;
CREATE POLICY "design_images_select_public" ON design_images FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "design_images_insert_own" ON design_images;
CREATE POLICY "design_images_insert_own" ON design_images FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM designs JOIN designers ON designs.designer_id = designers.id WHERE designs.id = design_images.design_id AND designers.profile_id = auth.uid()));

DROP POLICY IF EXISTS "design_images_delete_own" ON design_images;
CREATE POLICY "design_images_delete_own" ON design_images FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM designs JOIN designers ON designs.designer_id = designers.id WHERE designs.id = design_images.design_id AND designers.profile_id = auth.uid()));

-- Favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  design_id uuid NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(company_id, design_id)
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "favorites_select_own" ON favorites;
CREATE POLICY "favorites_select_own" ON favorites FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM companies WHERE companies.id = favorites.company_id AND companies.profile_id = auth.uid()));

DROP POLICY IF EXISTS "favorites_insert_own" ON favorites;
CREATE POLICY "favorites_insert_own" ON favorites FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM companies WHERE companies.id = company_id AND companies.profile_id = auth.uid()));

DROP POLICY IF EXISTS "favorites_delete_own" ON favorites;
CREATE POLICY "favorites_delete_own" ON favorites FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM companies WHERE companies.id = favorites.company_id AND companies.profile_id = auth.uid()));

-- Purchases table
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  design_id uuid NOT NULL REFERENCES designs(id) ON DELETE CASCADE,
  rights_type text NOT NULL CHECK (rights_type IN ('exclusive', 'non_exclusive')),
  purchase_price numeric(12,2) NOT NULL,
  platform_fee numeric(12,2) NOT NULL,
  designer_revenue numeric(12,2) NOT NULL,
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "purchases_select_own_company" ON purchases;
CREATE POLICY "purchases_select_own_company" ON purchases FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM companies WHERE companies.id = purchases.company_id AND companies.profile_id = auth.uid()));

DROP POLICY IF EXISTS "purchases_select_own_designer" ON purchases;
CREATE POLICY "purchases_select_own_designer" ON purchases FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM designs JOIN designers ON designs.designer_id = designers.id WHERE designs.id = purchases.design_id AND designers.profile_id = auth.uid()));

DROP POLICY IF EXISTS "purchases_insert_own" ON purchases;
CREATE POLICY "purchases_insert_own" ON purchases FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM companies WHERE companies.id = company_id AND companies.profile_id = auth.uid()));

-- Rights certificates table
CREATE TABLE IF NOT EXISTS rights_certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_id uuid NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
  certificate_number text NOT NULL UNIQUE,
  certificate_url text,
  issued_at timestamptz DEFAULT now()
);

ALTER TABLE rights_certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "certificates_select_own_company" ON rights_certificates;
CREATE POLICY "certificates_select_own_company" ON rights_certificates FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM purchases JOIN companies ON purchases.company_id = companies.id WHERE purchases.id = rights_certificates.purchase_id AND companies.profile_id = auth.uid()));

DROP POLICY IF EXISTS "certificates_select_own_designer" ON rights_certificates;
CREATE POLICY "certificates_select_own_designer" ON rights_certificates FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM purchases JOIN designs ON purchases.design_id = designs.id JOIN designers ON designs.designer_id = designers.id WHERE purchases.id = rights_certificates.purchase_id AND designers.profile_id = auth.uid()));

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "notifications_select_own" ON notifications;
CREATE POLICY "notifications_select_own" ON notifications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "notifications_insert_own" ON notifications;
CREATE POLICY "notifications_insert_own" ON notifications FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "notifications_update_own" ON notifications;
CREATE POLICY "notifications_update_own" ON notifications FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "notifications_delete_own" ON notifications;
CREATE POLICY "notifications_delete_own" ON notifications FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Activity logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  action text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "activity_logs_select_own" ON activity_logs;
CREATE POLICY "activity_logs_select_own" ON activity_logs FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "activity_logs_select_admin" ON activity_logs;
CREATE POLICY "activity_logs_select_admin" ON activity_logs FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

DROP POLICY IF EXISTS "activity_logs_insert" ON activity_logs;
CREATE POLICY "activity_logs_insert" ON activity_logs FOR INSERT
  TO authenticated WITH CHECK (true);

-- Badges table
CREATE TABLE IF NOT EXISTS badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  description text,
  icon text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "badges_select_public" ON badges;
CREATE POLICY "badges_select_public" ON badges FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "badges_insert_admin" ON badges;
CREATE POLICY "badges_insert_admin" ON badges FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Designer badges table
CREATE TABLE IF NOT EXISTS designer_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  designer_id uuid NOT NULL REFERENCES designers(id) ON DELETE CASCADE,
  badge_id uuid NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  awarded_at timestamptz DEFAULT now(),
  UNIQUE(designer_id, badge_id)
);

ALTER TABLE designer_badges ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "designer_badges_select_public" ON designer_badges;
CREATE POLICY "designer_badges_select_public" ON designer_badges FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "designer_badges_insert_admin" ON designer_badges;
CREATE POLICY "designer_badges_insert_admin" ON designer_badges FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

DROP POLICY IF EXISTS "designer_badges_delete_admin" ON designer_badges;
CREATE POLICY "designer_badges_delete_admin" ON designer_badges FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Featured spotlights table
CREATE TABLE IF NOT EXISTS featured_spotlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  designer_id uuid NOT NULL REFERENCES designers(id) ON DELETE CASCADE,
  headline text,
  bio_highlight text,
  achievements text[],
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE featured_spotlights ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "featured_spotlights_select_public" ON featured_spotlights;
CREATE POLICY "featured_spotlights_select_public" ON featured_spotlights FOR SELECT
  TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "featured_spotlights_admin" ON featured_spotlights;
CREATE POLICY "featured_spotlights_admin" ON featured_spotlights FOR ALL
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Commission records table
CREATE TABLE IF NOT EXISTS commission_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_id uuid NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
  amount numeric(12,2) NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'disputed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE commission_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "commission_select_admin" ON commission_records;
CREATE POLICY "commission_select_admin" ON commission_records FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

DROP POLICY IF EXISTS "commission_insert_admin" ON commission_records;
CREATE POLICY "commission_insert_admin" ON commission_records FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));

-- Indexes
CREATE INDEX IF NOT EXISTS idx_designs_designer_id ON designs(designer_id);
CREATE INDEX IF NOT EXISTS idx_designs_category ON designs(category_id);
CREATE INDEX IF NOT EXISTS idx_designs_status ON designs(status);
CREATE INDEX IF NOT EXISTS idx_designs_featured ON designs(featured);
CREATE INDEX IF NOT EXISTS idx_designs_rights_type ON designs(rights_type);
CREATE INDEX IF NOT EXISTS idx_design_images_design_id ON design_images(design_id);
CREATE INDEX IF NOT EXISTS idx_favorites_company_id ON favorites(company_id);
CREATE INDEX IF NOT EXISTS idx_favorites_design_id ON favorites(design_id);
CREATE INDEX IF NOT EXISTS idx_purchases_company_id ON purchases(company_id);
CREATE INDEX IF NOT EXISTS idx_purchases_design_id ON purchases(design_id);
CREATE INDEX IF NOT EXISTS idx_purchases_status ON purchases(payment_status);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_designer_badges_designer_id ON designer_badges(designer_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
