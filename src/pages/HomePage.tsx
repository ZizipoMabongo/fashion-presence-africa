import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Design, Designer, FeaturedSpotlight } from '../lib/supabase';
import {
  ArrowRight, Shield, Star, TrendingUp, Award, Heart, Eye, Users,
  ChevronRight, Mail, CheckCircle
} from 'lucide-react';

export function HomePage() {
  const [featuredDesigns, setFeaturedDesigns] = useState<Design[]>([]);
  const [trendingDesigns, setTrendingDesigns] = useState<Design[]>([]);
  const [featuredDesigners, setFeaturedDesigners] = useState<Designer[]>([]);
  const [spotlight, setSpotlight] = useState<FeaturedSpotlight | null>(null);
  const [stats, setStats] = useState({ designers: 0, designs: 0, companies: 0, purchases: 0 });
  const [, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [designsRes, trendingRes, designersRes, spotlightRes, statsRes] = await Promise.all([
        supabase.from('designs').select('*, designers(*, profiles(*)), categories(*)').eq('status', 'approved').eq('featured', true).limit(4),
        supabase.from('designs').select('*, designers(*, profiles(*)), categories(*)').eq('status', 'approved').order('saves', { ascending: false }).limit(4),
        supabase.from('designers').select('*, profiles(*), designer_badges(badges(*))').eq('verification_status', 'verified').eq('featured', true).limit(4),
        supabase.from('featured_spotlights').select('*, designers(*, profiles(*), designer_badges(badges(*)))').eq('is_active', true).limit(1),
        supabase.from('designs').select('count', { count: 'exact', head: true }).eq('status', 'approved'),
      ]);

      const { count: designersCount } = await supabase.from('designers').select('count', { count: 'exact', head: true });
      const { count: companiesCount } = await supabase.from('companies').select('count', { count: 'exact', head: true });
      const { count: purchasesCount } = await supabase.from('purchases').select('count', { count: 'exact', head: true }).eq('payment_status', 'completed');

      setFeaturedDesigns(designsRes.data || []);
      setTrendingDesigns(trendingRes.data || []);
      setFeaturedDesigners(designersRes.data || []);
      setSpotlight(spotlightRes.data?.[0] || null);
      setStats({
        designers: designersCount || 0,
        designs: statsRes.count || 0,
        companies: companiesCount || 0,
        purchases: purchasesCount || 0,
      });
      setLoading(false);
    };
    loadData();
  }, []);

  const formatPrice = (price: number | null) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#F9F7F4] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] leading-tight mb-6">
              Showcase. <span className="text-[#D4AF37]">Protect.</span> Sell.
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl">
              Fashion Presence Africa empowers South African designers by connecting their creativity with businesses seeking original fashion concepts and ownership rights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/marketplace"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors"
              >
                Explore Designs <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#111827] text-[#111827] font-medium rounded-lg hover:bg-[#111827] hover:text-white transition-colors"
              >
                Become A Designer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: stats.designers, label: 'Designers', icon: Users },
              { value: stats.designs, label: 'Designs', icon: Star },
              { value: stats.companies, label: 'Companies', icon: Shield },
              { value: stats.purchases, label: 'Purchases', icon: TrendingUp },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex justify-center mb-2">
                  <stat.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div className="font-serif text-3xl font-bold text-[#111827]">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Designs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#111827]">Featured Designs</h2>
              <p className="text-gray-500 mt-1">Handpicked by our curation team</p>
            </div>
            <Link to="/marketplace" className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#D4AF37] hover:text-[#b8962e]">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDesigns.map((design) => (
              <DesignCard key={design.id} design={design} formatPrice={formatPrice} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Designs */}
      <section className="py-16 bg-[#F9F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#111827]">Trending Now</h2>
              <p className="text-gray-500 mt-1">Most popular designs this week</p>
            </div>
            <Link to="/marketplace" className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#D4AF37] hover:text-[#b8962e]">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingDesigns.map((design) => (
              <DesignCard key={design.id} design={design} formatPrice={formatPrice} />
            ))}
          </div>
        </div>
      </section>

      {/* African Designer Spotlight */}
      {spotlight && spotlight.designers && (
        <section className="py-16 bg-[#2F6F4E] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm mb-6">
                  <Award className="w-4 h-4" /> {spotlight.headline}
                </div>
                <h2 className="font-serif text-4xl font-bold mb-4">
                  {spotlight.designers.profiles?.full_name}
                </h2>
                <p className="text-lg text-white/90 leading-relaxed mb-6">
                  {spotlight.bio_highlight}
                </p>
                <div className="space-y-2 mb-8">
                  {spotlight.achievements?.map((achievement, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-white/90">{achievement}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to={`/designers/${spotlight.designers.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#2F6F4E] font-medium rounded-lg hover:bg-gray-100 transition-colors"
                >
                  View Portfolio <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-80 bg-white/10 rounded-2xl border-2 border-white/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 mx-auto mb-4 flex items-center justify-center">
                      <span className="text-3xl font-serif font-bold text-white">
                        {spotlight.designers.profiles?.full_name?.charAt(0)}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">Designer Spotlight</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Designers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#111827]">Featured Designers</h2>
              <p className="text-gray-500 mt-1">Verified and talented creators</p>
            </div>
            <Link to="/designers" className="hidden sm:flex items-center gap-1 text-sm font-medium text-[#D4AF37] hover:text-[#b8962e]">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDesigners.map((designer) => (
              <Link key={designer.id} to={`/designers/${designer.id}`} className="group">
                <div className="bg-[#F9F7F4] rounded-xl p-6 text-center card-hover">
                  <div className="w-20 h-20 rounded-full bg-[#D4AF37] mx-auto mb-4 flex items-center justify-center text-white text-2xl font-serif font-bold">
                    {designer.profiles?.full_name?.charAt(0)}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#111827] group-hover:text-[#D4AF37] transition-colors">
                    {designer.brand_name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{designer.location}</p>
                  <p className="text-sm text-[#D4AF37] mt-1">{designer.specialization}</p>
                  {designer.designer_badges && designer.designer_badges.length > 0 && (
                    <div className="flex items-center justify-center gap-1 mt-3">
                      <Shield className="w-4 h-4 text-[#2F6F4E]" />
                      <span className="text-xs text-[#2F6F4E]">Verified</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-[#F9F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#111827]">How It Works</h2>
            <p className="text-gray-500 mt-2">Two paths, one marketplace</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-[#111827] mb-6">For Designers</h3>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Create Profile', desc: 'Build your brand and showcase your expertise' },
                  { step: '2', title: 'Upload Designs', desc: 'Share your original fashion concepts with the world' },
                  { step: '3', title: 'Choose Rights', desc: 'Select exclusive or non-exclusive licensing options' },
                  { step: '4', title: 'Set Pricing', desc: 'Determine your value and earn revenue' },
                  { step: '5', title: 'Get Discovered', desc: 'Connect with brands and businesses worldwide' },
                  { step: '6', title: 'Earn Revenue', desc: 'Receive payments and grow your design career' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-semibold text-sm shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-medium text-[#111827]">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-[#111827] mb-6">For Companies</h3>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Create Account', desc: 'Register as a company buyer on our platform' },
                  { step: '2', title: 'Browse Designs', desc: 'Explore thousands of original fashion concepts' },
                  { step: '3', title: 'Shortlist Favorites', desc: 'Save and organize designs you love' },
                  { step: '4', title: 'Purchase Rights', desc: 'Acquire exclusive or non-exclusive ownership' },
                  { step: '5', title: 'Receive Documentation', desc: 'Get official certificates and ownership files' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#2F6F4E] flex items-center justify-center text-white font-semibold text-sm shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-medium text-[#111827]">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Brands */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-400 uppercase tracking-wider mb-6">Trusted by leading brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {['Woolworths SA', 'Edgars Fashion', 'Truworths', 'Markham Brands', 'African Fashion Fund', 'House of Fashion'].map((brand, i) => (
              <span key={i} className="font-serif text-lg font-semibold text-gray-400">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#111827]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
          <h2 className="font-serif text-3xl font-bold text-white mb-4">Stay in the Loop</h2>
          <p className="text-gray-400 mb-8">Get updates on new designs, featured designers, and exclusive opportunities.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function DesignCard({ design, formatPrice }: { design: Design; formatPrice: (p: number | null) => string | null }) {
  return (
    <Link to={`/marketplace/${design.id}`} className="group">
      <div className="bg-white rounded-xl overflow-hidden border border-gray-100 card-hover">
        <div className="aspect-fashion bg-[#F9F7F4] relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#F9F7F4] to-[#f0ebe4]">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 mx-auto mb-2 flex items-center justify-center">
                <Star className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <p className="text-xs text-gray-400">{design.categories?.name}</p>
            </div>
          </div>
          {design.featured && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-[#D4AF37] text-white text-xs font-medium rounded">
              Featured
            </div>
          )}
          {design.rights_type === 'exclusive' && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-[#111827] text-white text-xs font-medium rounded">
              Exclusive
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-serif text-base font-semibold text-[#111827] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
            {design.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {design.designers?.profiles?.full_name || design.designers?.brand_name}
          </p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
              <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
            </div>
            <div className="text-right">
              {design.exclusive_price && design.exclusive_price > 0 && (
                <div className="text-sm font-semibold text-[#D4AF37]">
                  {formatPrice(design.exclusive_price)}
                </div>
              )}
              {design.non_exclusive_price && design.non_exclusive_price > 0 && (
                <div className="text-xs text-gray-400">
                  {formatPrice(design.non_exclusive_price)} non-excl.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
