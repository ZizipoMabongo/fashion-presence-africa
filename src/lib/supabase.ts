import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  role: 'designer' | 'company' | 'admin';
  avatar_url: string | null;
  verified: boolean;
  created_at: string;
};

export type Designer = {
  id: string;
  profile_id: string;
  brand_name: string;
  bio: string | null;
  location: string | null;
  specialization: string | null;
  website: string | null;
  instagram: string | null;
  badge: string | null;
  verification_status: 'pending' | 'verified' | 'rejected';
  featured: boolean;
  created_at: string;
  profiles?: Profile;
  designer_badges?: { badges: Badge }[];
};

export type Company = {
  id: string;
  profile_id: string;
  company_name: string;
  industry: string | null;
  website: string | null;
  contact_person: string | null;
  created_at: string;
  profiles?: Profile;
};

export type Category = {
  id: string;
  name: string;
  description: string | null;
};

export type Design = {
  id: string;
  designer_id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  rights_type: 'exclusive' | 'non_exclusive' | 'both';
  exclusive_price: number | null;
  non_exclusive_price: number | null;
  watermarked_preview: string | null;
  original_design_file: string | null;
  featured: boolean;
  views: number;
  saves: number;
  purchases: number;
  status: 'pending' | 'approved' | 'rejected' | 'sold';
  created_at: string;
  designers?: Designer;
  categories?: Category;
  design_images?: DesignImage[];
};

export type DesignImage = {
  id: string;
  design_id: string;
  image_url: string;
};

export type Badge = {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
};

export type Purchase = {
  id: string;
  company_id: string;
  design_id: string;
  rights_type: 'exclusive' | 'non_exclusive';
  purchase_price: number;
  platform_fee: number;
  designer_revenue: number;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  created_at: string;
  designs?: Design;
  companies?: Company;
};

export type RightsCertificate = {
  id: string;
  purchase_id: string;
  certificate_number: string;
  certificate_url: string | null;
  issued_at: string;
  purchases?: Purchase;
};

export type Notification = {
  id: string;
  user_id: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
};

export type FeaturedSpotlight = {
  id: string;
  designer_id: string;
  headline: string | null;
  bio_highlight: string | null;
  achievements: string[] | null;
  is_active: boolean;
  designers?: Designer;
};
