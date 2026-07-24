import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Design } from '../lib/supabase';
import {
  Heart, Eye, Share2, Shield, CheckCircle, Star,
  ShoppingCart, Globe, Instagram, MapPin, ChevronRight
} from 'lucide-react';

export function DesignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [design, setDesign] = useState<Design | null>(null);
  const [relatedDesigns, setRelatedDesigns] = useState<Design[]>([]);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [purchaseModal, setPurchaseModal] = useState(false);
  const [selectedRights, setSelectedRights] = useState<'exclusive' | 'non_exclusive'>('exclusive');
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [company, setCompany] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const { data } = await supabase
        .from('designs')
        .select('*, designers(*, profiles(*), designer_badges(badges(*))), categories(*)')
        .eq('id', id)
        .maybeSingle();
      if (data) {
        setDesign(data);
        // Increment views
        await supabase.from('designs').update({ views: (data.views || 0) + 1 }).eq('id', id);
        // Load related
        const { data: related } = await supabase
          .from('designs')
          .select('*, designers(*, profiles(*)), categories(*)')
          .eq('designer_id', data.designer_id)
          .eq('status', 'approved')
          .neq('id', id)
          .limit(4);
        setRelatedDesigns(related || []);
        // Check if saved
        if (user) {
          const { data: companyData } = await supabase
            .from('companies')
            .select('id')
            .eq('profile_id', user.id)
            .maybeSingle();
          if (companyData) {
            setCompany(companyData.id);
            const { data: fav } = await supabase
              .from('favorites')
              .select('id')
              .eq('company_id', companyData.id)
              .eq('design_id', id)
              .maybeSingle();
            setIsSaved(!!fav);
          }
        }
      }
      setLoading(false);
    };
    load();
  }, [id, user]);

  const handleSave = async () => {
    if (!user || !company || !id) return;
    if (isSaved) {
      await supabase.from('favorites').delete().eq('company_id', company).eq('design_id', id);
      setIsSaved(false);
      if (design) {
        await supabase.from('designs').update({ saves: Math.max(0, (design.saves || 0) - 1) }).eq('id', id);
        setDesign({ ...design, saves: Math.max(0, (design.saves || 0) - 1) });
      }
    } else {
      await supabase.from('favorites').insert({ company_id: company, design_id: id });
      setIsSaved(true);
      if (design) {
        await supabase.from('designs').update({ saves: (design.saves || 0) + 1 }).eq('id', id);
        setDesign({ ...design, saves: (design.saves || 0) + 1 });
      }
    }
  };

  const handlePurchase = async () => {
    if (!company || !design) return;
    setPurchasing(true);
    const price = selectedRights === 'exclusive' ? (design.exclusive_price || 0) : (design.non_exclusive_price || 0);
    const fee = price * 0.1;
    const revenue = price - fee;
    const { error } = await supabase.from('purchases').insert({
      company_id: company,
      design_id: design.id,
      rights_type: selectedRights,
      purchase_price: price,
      platform_fee: fee,
      designer_revenue: revenue,
      payment_status: 'completed',
    });
    if (!error) {
      setPurchaseSuccess(true);
      await supabase.from('designs').update({ purchases: (design.purchases || 0) + 1 }).eq('id', design.id);
    }
    setPurchasing(false);
  };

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

  if (!design) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-[#111827] mb-2">Design not found</h2>
          <Link to="/marketplace" className="text-[#D4AF37] hover:underline">Back to marketplace</Link>
        </div>
      </div>
    );
  }

  const designer = design.designers;
  const canBuy = user?.role === 'company';

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/marketplace" className="hover:text-[#D4AF37] transition-colors">Marketplace</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#111827]">{design.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-fashion bg-white rounded-xl border border-gray-100 overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-[#D4AF37]/20 mx-auto mb-4 flex items-center justify-center">
                  <Star className="w-12 h-12 text-[#D4AF37]" />
                </div>
                <p className="text-lg font-serif font-semibold text-[#111827]">{design.title}</p>
                <p className="text-sm text-gray-400 mt-1">{design.categories?.name}</p>
                <div className="mt-4 px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] text-sm rounded-full inline-block">
                  Watermarked Preview
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square bg-white rounded-lg border border-gray-100 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                    <span className="text-[#D4AF37] text-xs font-bold">{i + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                {design.featured && (
                  <span className="px-2 py-1 bg-[#D4AF37] text-white text-xs font-medium rounded">Featured</span>
                )}
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded">{design.categories?.name}</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-[#111827]">{design.title}</h1>
              <p className="text-gray-600 mt-3 leading-relaxed">{design.description}</p>
            </div>

            {/* Designer Card */}
            {designer && (
              <div className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-serif font-bold text-lg">
                    {designer.profiles?.full_name?.charAt(0) || 'D'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Link to={`/designers/${designer.id}`} className="font-semibold text-[#111827] hover:text-[#D4AF37] transition-colors">
                        {designer.brand_name || designer.profiles?.full_name}
                      </Link>
                      {designer.verification_status === 'verified' && (
                        <Shield className="w-4 h-4 text-[#2F6F4E]" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                      {designer.location && (
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {designer.location}</span>
                      )}
                      {designer.specialization && (
                        <span>{designer.specialization}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      {designer.website && (
                        <a href={designer.website} target="_blank" rel="noopener noreferrer" className="text-sm text-[#D4AF37] hover:underline flex items-center gap-1">
                          <Globe className="w-3 h-3" /> Website
                        </a>
                      )}
                      {designer.instagram && (
                        <span className="text-sm text-[#D4AF37] flex items-center gap-1"><Instagram className="w-3 h-3" /> {designer.instagram}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pricing */}
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Rights & Pricing</h3>
              <div className="space-y-4">
                {design.rights_type !== 'non_exclusive' && design.exclusive_price && design.exclusive_price > 0 && (
                  <div className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${selectedRights === 'exclusive' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-gray-100'}`}
                    onClick={() => setSelectedRights('exclusive')}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#111827]">Exclusive Rights</span>
                          <span className="px-2 py-0.5 bg-[#111827] text-white text-xs rounded">Full Ownership</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Full ownership transfer. Design removed from marketplace after purchase.</p>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <div className="text-xl font-semibold text-[#D4AF37]">{formatPrice(design.exclusive_price)}</div>
                      </div>
                    </div>
                  </div>
                )}
                {design.rights_type !== 'exclusive' && design.non_exclusive_price && design.non_exclusive_price > 0 && (
                  <div className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${selectedRights === 'non_exclusive' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-gray-100'}`}
                    onClick={() => setSelectedRights('non_exclusive')}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#111827]">Non-Exclusive Rights</span>
                          <span className="px-2 py-0.5 bg-[#2F6F4E] text-white text-xs rounded">License</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Multiple purchases allowed. Designer retains ownership.</p>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <div className="text-xl font-semibold text-[#D4AF37]">{formatPrice(design.non_exclusive_price)}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-4 p-3 bg-[#F9F7F4] rounded-lg text-sm text-gray-500">
                <span className="font-semibold text-[#111827]">Platform Fee:</span> 10% commission on all transactions
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {canBuy ? (
                <button
                  onClick={() => setPurchaseModal(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" /> Purchase Design
                </button>
              ) : (
                <Link
                  to="/register"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" /> Register as Buyer to Purchase
                </Link>
              )}
              <button
                onClick={handleSave}
                className={`p-4 rounded-lg border-2 transition-colors ${isSaved ? 'border-red-400 text-red-500 bg-red-50' : 'border-gray-200 text-gray-500 hover:border-red-400 hover:text-red-500'}`}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button className="p-4 rounded-lg border-2 border-gray-200 text-gray-500 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {design.views} views</span>
              <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {design.saves} saves</span>
              <span className="flex items-center gap-1"><ShoppingCart className="w-4 h-4" /> {design.purchases} purchases</span>
            </div>
          </div>
        </div>

        {/* Related Designs */}
        {relatedDesigns.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-[#111827] mb-6">More from this Designer</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedDesigns.map((d) => (
                <Link key={d.id} to={`/marketplace/${d.id}`} className="group">
                  <div className="bg-white rounded-xl overflow-hidden border border-gray-100 card-hover">
                    <div className="aspect-fashion bg-[#F9F7F4] flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                        <Star className="w-8 h-8 text-[#D4AF37]" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-base font-semibold text-[#111827] group-hover:text-[#D4AF37] line-clamp-1">{d.title}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-gray-500">{d.categories?.name}</span>
                        <span className="text-sm font-semibold text-[#D4AF37]">{formatPrice(d.exclusive_price)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Purchase Modal */}
      {purchaseModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            {!purchaseSuccess ? (
              <>
                <h3 className="font-serif text-xl font-bold text-[#111827] mb-4">Purchase Design</h3>
                <div className="bg-[#F9F7F4] rounded-lg p-4 mb-4">
                  <p className="font-semibold text-[#111827]">{design.title}</p>
                  <p className="text-sm text-gray-500">{selectedRights === 'exclusive' ? 'Exclusive Rights' : 'Non-Exclusive Rights'}</p>
                  <p className="text-xl font-semibold text-[#D4AF37] mt-2">
                    {formatPrice(selectedRights === 'exclusive' ? design.exclusive_price : design.non_exclusive_price)}
                  </p>
                </div>
                <div className="space-y-2 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#2F6F4E]" /> Ownership certificate included</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#2F6F4E]" /> Original design files delivered</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#2F6F4E]" /> Secure rights transfer</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePurchase}
                    disabled={purchasing}
                    className="flex-1 py-3 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors disabled:opacity-50"
                  >
                    {purchasing ? 'Processing...' : 'Confirm Purchase'}
                  </button>
                  <button
                    onClick={() => setPurchaseModal(false)}
                    className="px-4 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:border-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#2F6F4E] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#111827] mb-2">Purchase Complete!</h3>
                <p className="text-gray-500 mb-6">Your rights certificate has been generated. You can download it from your dashboard.</p>
                <div className="flex items-center gap-3">
                  <Link
                    to="/dashboard/company"
                    className="flex-1 py-3 bg-[#D4AF37] text-white font-medium rounded-lg text-center hover:bg-[#b8962e]"
                  >
                    View Dashboard
                  </Link>
                  <button
                    onClick={() => setPurchaseModal(false)}
                    className="px-4 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-600"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
