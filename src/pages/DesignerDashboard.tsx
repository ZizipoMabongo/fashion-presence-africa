import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Design, Purchase, Notification, Designer } from '../lib/supabase';
import {
  LayoutDashboard, Image, DollarSign, Eye, Heart, TrendingUp, Star,
  ShoppingCart, Bell, Plus, BarChart3
} from 'lucide-react';

export function DesignerDashboard() {
  const { user } = useAuth();
  const [designer, setDesigner] = useState<Designer | null>(null);
  const [designs, setDesigns] = useState<Design[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'portfolio' | 'upload' | 'analytics' | 'revenue' | 'notifications'>('overview');
  const [loading, setLoading] = useState(true);
  const [uploadForm, setUploadForm] = useState({
    title: '', description: '', category_id: '', rights_type: 'both' as 'exclusive' | 'non_exclusive' | 'both',
    exclusive_price: '', non_exclusive_price: ''
  });
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const { data: designerData } = await supabase
        .from('designers')
        .select('*')
        .eq('profile_id', user.id)
        .maybeSingle();
      if (designerData) {
        setDesigner(designerData);
        const [designsRes, purchasesRes, notifRes, catRes] = await Promise.all([
          supabase.from('designs').select('*, categories(*)').eq('designer_id', designerData.id).order('created_at', { ascending: false }),
          supabase.from('purchases').select('*, designs(*)').eq('design_id', supabase.rpc('get_designer_designs', { designer_uuid: designerData.id })),
          supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10),
          supabase.from('categories').select('id, name'),
        ]);
        setDesigns(designsRes.data || []);
        setPurchases(purchasesRes.data || []);
        setNotifications(notifRes.data || []);
        setCategories(catRes.data || []);
        const totalRevenue = (purchasesRes.data || []).reduce((sum, p) => sum + (p.designer_revenue || 0), 0);
        setRevenue(totalRevenue);
      }
      setLoading(false);
    };
    load();
  }, [user]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!designer) return;
    setUploading(true);
    await supabase.from('designs').insert({
      designer_id: designer.id,
      title: uploadForm.title,
      description: uploadForm.description,
      category_id: uploadForm.category_id || null,
      rights_type: uploadForm.rights_type,
      exclusive_price: uploadForm.exclusive_price ? parseFloat(uploadForm.exclusive_price) : null,
      non_exclusive_price: uploadForm.non_exclusive_price ? parseFloat(uploadForm.non_exclusive_price) : null,
      status: 'pending',
    });
    setUploadForm({ title: '', description: '', category_id: '', rights_type: 'both', exclusive_price: '', non_exclusive_price: '' });
    const { data } = await supabase.from('designs').select('*, categories(*)').eq('designer_id', designer.id).order('created_at', { ascending: false });
    setDesigns(data || []);
    setUploading(false);
    setActiveTab('portfolio');
  };

  const formatPrice = (price: number | null) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price);
  };

  const totalViews = designs.reduce((sum, d) => sum + (d.views || 0), 0);
  const totalSaves = designs.reduce((sum, d) => sum + (d.saves || 0), 0);
  const totalPurchases = designs.reduce((sum, d) => sum + (d.purchases || 0), 0);

  const navItems = [
    { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
    { id: 'portfolio' as const, label: 'Portfolio', icon: Image },
    { id: 'upload' as const, label: 'Upload Design', icon: Plus },
    { id: 'analytics' as const, label: 'Analytics', icon: BarChart3 },
    { id: 'revenue' as const, label: 'Revenue', icon: DollarSign },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
  ];

  if (loading) return <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center"><div className="animate-spin w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3 mb-6 p-2">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-serif font-bold">
                  {user?.full_name?.charAt(0) || 'D'}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#111827]">{user?.full_name}</p>
                  <p className="text-xs text-gray-500">Designer</p>
                </div>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === item.id ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" /> {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Designs', value: designs.length, icon: Image },
                    { label: 'Total Views', value: totalViews, icon: Eye },
                    { label: 'Total Saves', value: totalSaves, icon: Heart },
                    { label: 'Total Purchases', value: totalPurchases, icon: ShoppingCart },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                          <stat.icon className="w-4 h-4 text-[#D4AF37]" />
                        </div>
                        <span className="text-sm text-gray-500">{stat.label}</span>
                      </div>
                      <div className="font-serif text-2xl font-bold text-[#111827]">{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-semibold text-[#111827]">Recent Designs</h3>
                    <button onClick={() => setActiveTab('portfolio')} className="text-sm text-[#D4AF37] hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {designs.slice(0, 5).map((design) => (
                      <div key={design.id} className="flex items-center justify-between p-3 bg-[#F9F7F4] rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                            <Star className="w-5 h-5 text-[#D4AF37]" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#111827]">{design.title}</p>
                            <p className="text-xs text-gray-500">{design.categories?.name} · {design.status}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
                          <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
                        </div>
                      </div>
                    ))}
                    {designs.length === 0 && (
                      <p className="text-center text-gray-500 py-8">No designs yet. Upload your first design!</p>
                    )}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-semibold text-[#111827]">Recent Notifications</h3>
                    <button onClick={() => setActiveTab('notifications')} className="text-sm text-[#D4AF37] hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {notifications.slice(0, 3).map((n) => (
                      <div key={n.id} className="flex items-start gap-3 p-3 bg-[#F9F7F4] rounded-lg">
                        <Bell className="w-4 h-4 text-[#D4AF37] mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{n.title}</p>
                          <p className="text-xs text-gray-500">{n.message}</p>
                        </div>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <p className="text-center text-gray-500 py-8">No notifications yet</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Portfolio */}
            {activeTab === 'portfolio' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-lg font-semibold text-[#111827]">My Portfolio</h3>
                  <button onClick={() => setActiveTab('upload')} className="px-4 py-2 bg-[#D4AF37] text-white text-sm rounded-lg hover:bg-[#b8962e]">
                    <Plus className="w-4 h-4 inline mr-1" /> Upload
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {designs.map((design) => (
                    <div key={design.id} className="bg-[#F9F7F4] rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-[#111827]">{design.title}</p>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          design.status === 'approved' ? 'bg-[#2F6F4E]/10 text-[#2F6F4E]' :
                          design.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{design.status}</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">{design.categories?.name}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3 text-gray-400">
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
                          <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
                        </div>
                        <div className="text-[#D4AF37] font-semibold">{formatPrice(design.exclusive_price)}</div>
                      </div>
                    </div>
                  ))}
                  {designs.length === 0 && (
                    <p className="text-center text-gray-500 py-12 col-span-2">No designs yet. Upload your first design!</p>
                  )}
                </div>
              </div>
            )}

            {/* Upload */}
            {activeTab === 'upload' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">Upload New Design</h3>
                <form onSubmit={handleUpload} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Title</label>
                    <input
                      type="text"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
                    <textarea
                      value={uploadForm.description}
                      onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
                    <select
                      value={uploadForm.category_id}
                      onChange={(e) => setUploadForm({ ...uploadForm, category_id: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                    >
                      <option value="">Select category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Rights Type</label>
                    <select
                      value={uploadForm.rights_type}
                      onChange={(e) => setUploadForm({ ...uploadForm, rights_type: e.target.value as 'exclusive' | 'non_exclusive' | 'both' })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                    >
                      <option value="both">Both (Exclusive & Non-Exclusive)</option>
                      <option value="exclusive">Exclusive Only</option>
                      <option value="non_exclusive">Non-Exclusive Only</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Exclusive Price (ZAR)</label>
                      <input
                        type="number"
                        value={uploadForm.exclusive_price}
                        onChange={(e) => setUploadForm({ ...uploadForm, exclusive_price: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Non-Exclusive Price (ZAR)</label>
                      <input
                        type="number"
                        value={uploadForm.non_exclusive_price}
                        onChange={(e) => setUploadForm({ ...uploadForm, non_exclusive_price: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full py-3 bg-[#D4AF37] text-white font-medium rounded-lg hover:bg-[#b8962e] transition-colors disabled:opacity-50"
                  >
                    {uploading ? 'Uploading...' : 'Upload Design'}
                  </button>
                </form>
              </div>
            )}

            {/* Analytics */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Views', value: totalViews, icon: Eye },
                    { label: 'Total Saves', value: totalSaves, icon: Heart },
                    { label: 'Conversion Rate', value: totalViews > 0 ? `${((totalPurchases / totalViews) * 100).toFixed(1)}%` : '0%', icon: TrendingUp },
                    { label: 'Top Design', value: designs.length > 0 ? Math.max(...designs.map(d => d.saves || 0)) : 0, icon: Star },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                          <stat.icon className="w-4 h-4 text-[#D4AF37]" />
                        </div>
                        <span className="text-sm text-gray-500">{stat.label}</span>
                      </div>
                      <div className="font-serif text-2xl font-bold text-[#111827]">{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Top Performing Designs</h3>
                  <div className="space-y-3">
                    {designs.sort((a, b) => (b.saves || 0) - (a.saves || 0)).slice(0, 5).map((design, i) => (
                      <div key={design.id} className="flex items-center gap-4 p-3 bg-[#F9F7F4] rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-white font-bold text-sm">{i + 1}</div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#111827]">{design.title}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
                            <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
                            <span className="flex items-center gap-1"><ShoppingCart className="w-3 h-3" /> {design.purchases}</span>
                          </div>
                        </div>
                        <div className="text-sm font-semibold text-[#D4AF37]">{formatPrice(design.exclusive_price)}</div>
                      </div>
                    ))}
                    {designs.length === 0 && <p className="text-center text-gray-500 py-8">No data yet</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Revenue */}
            {activeTab === 'revenue' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Revenue</p>
                      <p className="font-serif text-3xl font-bold text-[#111827]">
                        {new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(revenue)}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Total Sales</p>
                      <p className="font-serif text-xl font-bold text-[#111827]">{totalPurchases}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Avg. Sale</p>
                      <p className="font-serif text-xl font-bold text-[#111827]">
                        {totalPurchases > 0 ? new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(revenue / totalPurchases) : 'R0'}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Platform Fee</p>
                      <p className="font-serif text-xl font-bold text-[#111827]">10%</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Purchase History</h3>
                  <div className="space-y-3">
                    {purchases.map((purchase) => (
                      <div key={purchase.id} className="flex items-center justify-between p-3 bg-[#F9F7F4] rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{purchase.designs?.title}</p>
                          <p className="text-xs text-gray-500">{purchase.rights_type} rights · {purchase.payment_status}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-[#D4AF37]">
                            {new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(purchase.designer_revenue)}
                          </p>
                          <p className="text-xs text-gray-400">Your earnings</p>
                        </div>
                      </div>
                    ))}
                    {purchases.length === 0 && (
                      <p className="text-center text-gray-500 py-8">No purchases yet. Keep creating!</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Notifications</h3>
                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div key={n.id} className={`flex items-start gap-3 p-3 rounded-lg ${n.read ? 'bg-gray-50' : 'bg-[#D4AF37]/5'}`}>
                      <Bell className={`w-4 h-4 mt-0.5 ${n.read ? 'text-gray-400' : 'text-[#D4AF37]'}`} />
                      <div>
                        <p className={`text-sm font-medium ${n.read ? 'text-gray-600' : 'text-[#111827]'}`}>{n.title}</p>
                        <p className="text-xs text-gray-500">{n.message}</p>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <p className="text-center text-gray-500 py-8">No notifications</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
