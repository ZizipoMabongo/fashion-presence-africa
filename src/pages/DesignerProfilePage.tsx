import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Designer, Design } from '../lib/supabase';
import { Shield, MapPin, Star, Eye, Heart, Globe, Instagram, Award } from 'lucide-react';

export function DesignerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [designer, setDesigner] = useState<Designer | null>(null);
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const { data: designerData } = await supabase
        .from('designers')
        .select('*, profiles(*), designer_badges(badges(*))')
        .eq('id', id)
        .maybeSingle();
      if (designerData) {
        setDesigner(designerData);
        const { data: designsData } = await supabase
          .from('designs')
          .select('*, categories(*)')
          .eq('designer_id', id)
          .eq('status', 'approved')
          .order('created_at', { ascending: false });
        setDesigns(designsData || []);
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const formatPrice = (price: number | null) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!designer) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-[#111827] mb-2">Designer not found</h2>
          <Link to="/designers" className="text-[#D4AF37] hover:underline">Back to designers</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      {/* Hero Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#D4AF37] flex items-center justify-center text-white text-4xl font-serif font-bold shrink-0">
              {designer.profiles?.full_name?.charAt(0) || 'D'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-serif text-3xl font-bold text-[#111827]">{designer.brand_name}</h1>
                {designer.verification_status === 'verified' && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#2F6F4E]/10 text-[#2F6F4E] text-xs rounded-full">
                    <Shield className="w-3 h-3" /> Verified
                  </span>
                )}
                {designer.featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs rounded-full">
                    <Award className="w-3 h-3" /> Featured
                  </span>
                )}
              </div>
              <p className="text-gray-500 mt-1">{designer.profiles?.full_name}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-gray-500 flex-wrap">
                {designer.location && (
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {designer.location}</span>
                )}
                {designer.specialization && (
                  <span>{designer.specialization}</span>
                )}
                {designer.website && (
                  <a href={designer.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[#D4AF37] hover:underline">
                    <Globe className="w-4 h-4" /> Website
                  </a>
                )}
                {designer.instagram && (
                  <span className="flex items-center gap-1 text-[#D4AF37]"><Instagram className="w-4 h-4" /> {designer.instagram}</span>
                )}
              </div>
              {designer.bio && (
                <p className="text-gray-600 mt-4 leading-relaxed max-w-2xl">{designer.bio}</p>
              )}
              {designer.designer_badges && designer.designer_badges.length > 0 && (
                <div className="flex items-center gap-2 mt-4 flex-wrap">
                  {designer.designer_badges.map((db, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-[#F9F7F4] text-[#D4AF37] text-xs rounded-full">
                      <Award className="w-3 h-3" /> {db.badges?.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-serif text-2xl font-bold text-[#111827] mb-6">Portfolio ({designs.length} designs)</h2>
        {designs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
            <Star className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No designs available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {designs.map((design) => (
              <Link key={design.id} to={`/marketplace/${design.id}`} className="group">
                <div className="bg-white rounded-xl overflow-hidden border border-gray-100 card-hover">
                  <div className="aspect-fashion bg-[#F9F7F4] flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                      <Star className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-base font-semibold text-[#111827] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                      {design.title}
                    </h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-gray-500">{design.categories?.name}</span>
                      <span className="text-sm font-semibold text-[#D4AF37]">{formatPrice(design.exclusive_price)}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
                      <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
