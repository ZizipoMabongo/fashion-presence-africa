import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Design, Designer, Purchase, Profile, FeaturedSpotlight } from '../lib/supabase';
import {
  LayoutDashboard, Users, Image, ShoppingCart, TrendingUp, Shield,
  Award, BarChart3, DollarSign, Bell
} from 'lucide-react';

export function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'designs' | 'designers' | 'users' | 'purchases' | 'analytics' | 'spotlight'>('overview');
  const [stats, setStats] = useState({
    totalDesigners: 0, verifiedDesigners: 0, totalCompanies: 0, totalDesigns: 0,
    approvedDesigns: 0, pendingDesigns: 0, totalPurchases: 0, totalRevenue: 0,
    totalCommission: 0
  });
  const [designs, setDesigns] = useState<Design[]>([]);
  const [designers, setDesigners] = useState<Designer[]>([]);
  const [users, setUsers] = useState<Profile[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [spotlight, setSpotlight] = useState<FeaturedSpotlight[]>([]);
  const [loading, setLoading] = useState(true);
  const [designFilter, setDesignFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [designerFilter, setDesignerFilter] = useState<'all' | 'pending' | 'verified' | 'rejected'>('all');

  const loadData = async () => {
    const [designersRes, companiesRes, designsRes, purchasesRes, usersRes, spotlightRes] = await Promise.all([
      supabase.from('designers').select('*, profiles(*)'),
      supabase.from('companies').select('count', { count: 'exact', head: true }),
      supabase.from('designs').select('*, designers(*, profiles(*)), categories(*)'),
      supabase.from('purchases').select('*, designs(*, designers(*, profiles(*))), companies(*, profiles(*))'),
      supabase.from('profiles').select('*'),
      supabase.from('featured_spotlights').select('*, designers(*, profiles(*))'),
    ]);

    const allDesigners = designersRes.data || [];
    const allDesigns = designsRes.data || [];
    const allPurchases = purchasesRes.data || [];

    setDesigners(allDesigners);
    setDesigns(allDesigns);
    setPurchases(allPurchases);
    setUsers(usersRes.data || []);
    setSpotlight(spotlightRes.data || []);

    const totalRevenue = allPurchases.reduce((sum, p) => sum + (p.purchase_price || 0), 0);
    const totalCommission = allPurchases.reduce((sum, p) => sum + (p.platform_fee || 0), 0);

    setStats({
      totalDesigners: allDesigners.length,
      verifiedDesigners: allDesigners.filter(d => d.verification_status === 'verified').length,
      totalCompanies: companiesRes.count || 0,
      totalDesigns: allDesigns.length,
      approvedDesigns: allDesigns.filter(d => d.status === 'approved').length,
      pendingDesigns: allDesigns.filter(d => d.status === 'pending').length,
      totalPurchases: allPurchases.length,
      totalRevenue,
      totalCommission,
    });
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const approveDesign = async (id: string) => {
    await supabase.from('designs').update({ status: 'approved' }).eq('id', id);
    loadData();
  };

  const rejectDesign = async (id: string) => {
    await supabase.from('designs').update({ status: 'rejected' }).eq('id', id);
    loadData();
  };

  const verifyDesigner = async (id: string) => {
    await supabase.from('designers').update({ verification_status: 'verified' }).eq('id', id);
    loadData();
  };

  const rejectDesigner = async (id: string) => {
    await supabase.from('designers').update({ verification_status: 'rejected' }).eq('id', id);
    loadData();
  };

  const toggleFeatured = async (designId: string, current: boolean) => {
    await supabase.from('designs').update({ featured: !current }).eq('id', designId);
    loadData();
  };

  const toggleDesignerFeatured = async (designerId: string, current: boolean) => {
    await supabase.from('designers').update({ featured: !current }).eq('id', designerId);
    loadData();
  };

  const formatPrice = (price: number | null) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price);
  };

  const navItems = [
    { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
    { id: 'designs' as const, label: 'Designs', icon: Image },
    { id: 'designers' as const, label: 'Designers', icon: Users },
    { id: 'users' as const, label: 'Users', icon: Shield },
    { id: 'purchases' as const, label: 'Purchases', icon: ShoppingCart },
    { id: 'analytics' as const, label: 'Analytics', icon: BarChart3 },
    { id: 'spotlight' as const, label: 'Spotlight', icon: Award },
  ];

  const filteredDesigns = designFilter === 'all' ? designs : designs.filter(d => d.status === designFilter);
  const filteredDesigners = designerFilter === 'all' ? designers : designers.filter(d => d.verification_status === designerFilter);

  if (loading) return <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center"><div className="animate-spin w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3 mb-6 p-2">
                <div className="w-10 h-10 rounded-full bg-[#111827] flex items-center justify-center text-white font-bold">
                  {user?.full_name?.charAt(0) || 'A'}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#111827]">{user?.full_name}</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === item.id ? 'bg-[#111827]/10 text-[#111827]' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" /> {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Total Designers', value: stats.totalDesigners, icon: Users },
                    { label: 'Verified Designers', value: stats.verifiedDesigners, icon: Shield },
                    { label: 'Total Companies', value: stats.totalCompanies, icon: Users },
                    { label: 'Total Designs', value: stats.totalDesigns, icon: Image },
                    { label: 'Pending Designs', value: stats.pendingDesigns, icon: Bell },
                    { label: 'Total Purchases', value: stats.totalPurchases, icon: ShoppingCart },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#111827]/10 flex items-center justify-center">
                          <stat.icon className="w-4 h-4 text-[#111827]" />
                        </div>
                        <span className="text-sm text-gray-500">{stat.label}</span>
                      </div>
                      <div className="font-serif text-2xl font-bold text-[#111827]">{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total Revenue</p>
                        <p className="font-serif text-2xl font-bold text-[#111827]">{formatPrice(stats.totalRevenue)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2F6F4E]/10 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#2F6F4E]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Platform Commission (10%)</p>
                        <p className="font-serif text-2xl font-bold text-[#111827]">{formatPrice(stats.totalCommission)}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Pending Approvals</h3>
                  <div className="space-y-3">
                    {designs.filter(d => d.status === 'pending').slice(0, 5).map((design) => (
                      <div key={design.id} className="flex items-center justify-between p-3 bg-[#F9F7F4] rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                            <Image className="w-5 h-5 text-yellow-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#111827]">{design.title}</p>
                            <p className="text-xs text-gray-500">{design.designers?.profiles?.full_name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => approveDesign(design.id)} className="px-3 py-1 bg-[#2F6F4E] text-white text-xs rounded-lg hover:bg-[#255c40]">Approve</button>
                          <button onClick={() => rejectDesign(design.id)} className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600">Reject</button>
                        </div>
                      </div>
                    ))}
                    {designs.filter(d => d.status === 'pending').length === 0 && (
                      <p className="text-center text-gray-500 py-4">No pending designs</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'designs' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-lg font-semibold text-[#111827]">All Designs</h3>
                  <div className="flex items-center gap-2">
                    {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
                      <button key={f} onClick={() => setDesignFilter(f)} className={`px-3 py-1 text-xs rounded-lg capitalize ${designFilter === f ? 'bg-[#111827] text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {filteredDesigns.map((design) => (
                    <div key={design.id} className="flex items-center justify-between p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                          <Image className="w-5 h-5 text-[#D4AF37]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{design.title}</p>
                          <p className="text-xs text-gray-500">{design.designers?.profiles?.full_name} · {design.categories?.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          design.status === 'approved' ? 'bg-[#2F6F4E]/10 text-[#2F6F4E]' :
                          design.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{design.status}</span>
                        {design.status === 'pending' && (
                          <>
                            <button onClick={() => approveDesign(design.id)} className="px-2 py-1 bg-[#2F6F4E] text-white text-xs rounded">Approve</button>
                            <button onClick={() => rejectDesign(design.id)} className="px-2 py-1 bg-red-500 text-white text-xs rounded">Reject</button>
                          </>
                        )}
                        <button onClick={() => toggleFeatured(design.id, design.featured)} className={`px-2 py-1 text-xs rounded ${design.featured ? 'bg-[#D4AF37] text-white' : 'bg-gray-100 text-gray-600'}`}>
                          {design.featured ? 'Featured' : 'Feature'}
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredDesigns.length === 0 && <p className="text-center text-gray-500 py-8">No designs found</p>}
                </div>
              </div>
            )}

            {activeTab === 'designers' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-lg font-semibold text-[#111827]">All Designers</h3>
                  <div className="flex items-center gap-2">
                    {(['all', 'pending', 'verified', 'rejected'] as const).map(f => (
                      <button key={f} onClick={() => setDesignerFilter(f)} className={`px-3 py-1 text-xs rounded-lg capitalize ${designerFilter === f ? 'bg-[#111827] text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {filteredDesigners.map((designer) => (
                    <div key={designer.id} className="flex items-center justify-between p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-bold">
                          {designer.profiles?.full_name?.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{designer.brand_name}</p>
                          <p className="text-xs text-gray-500">{designer.profiles?.full_name} · {designer.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          designer.verification_status === 'verified' ? 'bg-[#2F6F4E]/10 text-[#2F6F4E]' :
                          designer.verification_status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{designer.verification_status}</span>
                        {designer.verification_status === 'pending' && (
                          <>
                            <button onClick={() => verifyDesigner(designer.id)} className="px-2 py-1 bg-[#2F6F4E] text-white text-xs rounded">Verify</button>
                            <button onClick={() => rejectDesigner(designer.id)} className="px-2 py-1 bg-red-500 text-white text-xs rounded">Reject</button>
                          </>
                        )}
                        <button onClick={() => toggleDesignerFeatured(designer.id, designer.featured)} className={`px-2 py-1 text-xs rounded ${designer.featured ? 'bg-[#D4AF37] text-white' : 'bg-gray-100 text-gray-600'}`}>
                          {designer.featured ? 'Featured' : 'Feature'}
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredDesigners.length === 0 && <p className="text-center text-gray-500 py-8">No designers found</p>}
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">All Users</h3>
                <div className="space-y-3">
                  {users.map((u) => (
                    <div key={u.id} className="flex items-center justify-between p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#111827] flex items-center justify-center text-white font-bold">
                          {u.full_name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{u.full_name}</p>
                          <p className="text-xs text-gray-500">{u.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                          u.role === 'admin' ? 'bg-[#111827] text-white' :
                          u.role === 'designer' ? 'bg-[#D4AF37]/10 text-[#D4AF37]' :
                          'bg-[#2F6F4E]/10 text-[#2F6F4E]'
                        }`}>{u.role}</span>
                        <span className={`px-2 py-1 text-xs rounded-full ${u.verified ? 'bg-[#2F6F4E]/10 text-[#2F6F4E]' : 'bg-gray-100 text-gray-600'}`}>
                          {u.verified ? 'Verified' : 'Unverified'}
                        </span>
                      </div>
                    </div>
                  ))}
                  {users.length === 0 && <p className="text-center text-gray-500 py-8">No users found</p>}
                </div>
              </div>
            )}

            {activeTab === 'purchases' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">All Purchases</h3>
                <div className="space-y-3">
                  {purchases.map((purchase) => (
                    <div key={purchase.id} className="flex items-center justify-between p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                          <ShoppingCart className="w-5 h-5 text-[#D4AF37]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{purchase.designs?.title}</p>
                          <p className="text-xs text-gray-500">{purchase.designs?.designers?.profiles?.full_name} · {purchase.companies?.company_name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-[#111827]">{formatPrice(purchase.purchase_price)}</p>
                        <p className="text-xs text-gray-500">{purchase.rights_type} · {purchase.payment_status}</p>
                        <p className="text-xs text-[#2F6F4E]">Fee: {formatPrice(purchase.platform_fee)}</p>
                      </div>
                    </div>
                  ))}
                  {purchases.length === 0 && <p className="text-center text-gray-500 py-8">No purchases yet</p>}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Total Revenue', value: formatPrice(stats.totalRevenue), icon: DollarSign },
                    { label: 'Commission Earned', value: formatPrice(stats.totalCommission), icon: TrendingUp },
                    { label: 'Avg Purchase', value: stats.totalPurchases > 0 ? formatPrice(stats.totalRevenue / stats.totalPurchases) : 'R0', icon: ShoppingCart },
                    { label: 'Designers', value: stats.totalDesigners, icon: Users },
                    { label: 'Companies', value: stats.totalCompanies, icon: Users },
                    { label: 'Designs', value: stats.totalDesigns, icon: Image },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#111827]/10 flex items-center justify-center">
                          <stat.icon className="w-4 h-4 text-[#111827]" />
                        </div>
                        <span className="text-sm text-gray-500">{stat.label}</span>
                      </div>
                      <div className="font-serif text-xl font-bold text-[#111827]">{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Top Performing Categories</h3>
                  <div className="space-y-3">
                    {(() => {
                      const catMap = designs.reduce((acc, d) => {
                        const cat = d.categories?.name || 'Uncategorized';
                        acc[cat] = (acc[cat] || 0) + (d.saves || 0);
                        return acc;
                      }, {} as Record<string, number>);
                      const maxVal = Math.max(1, ...Object.values(catMap));
                      return Object.entries(catMap).sort(([, a], [, b]) => b - a).map(([cat, saves]) => (
                        <div key={cat} className="flex items-center gap-3">
                          <div className="flex-1 h-4 bg-[#F9F7F4] rounded-full overflow-hidden">
                            <div className="h-full bg-[#D4AF37] rounded-full" style={{ width: `${Math.min(100, (saves / maxVal) * 100)}%` }} />
                          </div>
                          <span className="text-sm text-gray-600 w-24">{cat}</span>
                          <span className="text-sm font-semibold text-[#111827]">{saves} saves</span>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'spotlight' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">Designer Spotlight</h3>
                <div className="space-y-4">
                  {spotlight.map((s) => (
                    <div key={s.id} className="p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-bold">
                            {s.designers?.profiles?.full_name?.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-[#111827]">{s.designers?.profiles?.full_name}</p>
                            <p className="text-sm text-[#D4AF37]">{s.headline}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${s.is_active ? 'bg-[#2F6F4E]/10 text-[#2F6F4E]' : 'bg-gray-100 text-gray-600'}`}>
                          {s.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{s.bio_highlight}</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        {s.achievements?.map((a, i) => (
                          <span key={i} className="px-2 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs rounded-full">{a}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {spotlight.length === 0 && <p className="text-center text-gray-500 py-8">No spotlights configured</p>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
