import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Design, Purchase, Notification, RightsCertificate } from '../lib/supabase';
import {
  LayoutDashboard, Heart, ShoppingCart, Download, Bell, FileText,
  Eye, Star
} from 'lucide-react';

export function CompanyDashboard() {
  const { user } = useAuth();
  const [companyId, setCompanyId] = useState<string | null>(null);
  void companyId;
  const [savedDesigns, setSavedDesigns] = useState<Design[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [certificates, setCertificates] = useState<RightsCertificate[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'favorites' | 'purchases' | 'certificates' | 'notifications'>('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const { data: companyData } = await supabase
        .from('companies')
        .select('id')
        .eq('profile_id', user.id)
        .maybeSingle();
      if (companyData) {
        setCompanyId(companyData.id);
        const [favsRes, purchasesRes, certRes, notifRes] = await Promise.all([
          supabase.from('favorites').select('*, designs(*, designers(*, profiles(*)), categories(*))').eq('company_id', companyData.id),
          supabase.from('purchases').select('*, designs(*, designers(*, profiles(*)), categories(*))').eq('company_id', companyData.id).order('created_at', { ascending: false }),
          supabase.from('rights_certificates').select('*, purchases(*, designs(*, designers(*, profiles(*))))').eq('purchases.company_id', companyData.id),
          supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10),
        ]);
        setSavedDesigns((favsRes.data || []).map(f => f.designs));
        setPurchases(purchasesRes.data || []);
        setCertificates(certRes.data || []);
        setNotifications(notifRes.data || []);
      }
      setLoading(false);
    };
    load();
  }, [user]);

  const formatPrice = (price: number | null) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price);
  };

  const navItems = [
    { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
    { id: 'favorites' as const, label: 'Saved Designs', icon: Heart },
    { id: 'purchases' as const, label: 'Purchases', icon: ShoppingCart },
    { id: 'certificates' as const, label: 'Certificates', icon: FileText },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
  ];

  if (loading) return <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center"><div className="animate-spin w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3 mb-6 p-2">
                <div className="w-10 h-10 rounded-full bg-[#2F6F4E] flex items-center justify-center text-white font-bold">
                  {user?.full_name?.charAt(0) || 'C'}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#111827]">{user?.full_name}</p>
                  <p className="text-xs text-gray-500">Company Buyer</p>
                </div>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === item.id ? 'bg-[#2F6F4E]/10 text-[#2F6F4E]' : 'text-gray-600 hover:bg-gray-50'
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
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Saved Designs', value: savedDesigns.length, icon: Heart },
                    { label: 'Purchases', value: purchases.length, icon: ShoppingCart },
                    { label: 'Certificates', value: certificates.length, icon: FileText },
                    { label: 'Notifications', value: notifications.filter(n => !n.read).length, icon: Bell },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#2F6F4E]/10 flex items-center justify-center">
                          <stat.icon className="w-4 h-4 text-[#2F6F4E]" />
                        </div>
                        <span className="text-sm text-gray-500">{stat.label}</span>
                      </div>
                      <div className="font-serif text-2xl font-bold text-[#111827]">{stat.value}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-semibold text-[#111827]">Recent Purchases</h3>
                    <button onClick={() => setActiveTab('purchases')} className="text-sm text-[#2F6F4E] hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {purchases.slice(0, 3).map((purchase) => (
                      <div key={purchase.id} className="flex items-center justify-between p-3 bg-[#F9F7F4] rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#2F6F4E]/10 flex items-center justify-center">
                            <ShoppingCart className="w-5 h-5 text-[#2F6F4E]" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#111827]">{purchase.designs?.title}</p>
                            <p className="text-xs text-gray-500">{purchase.rights_type} rights</p>
                          </div>
                        </div>
                        <div className="text-sm font-semibold text-[#2F6F4E]">{formatPrice(purchase.purchase_price)}</div>
                      </div>
                    ))}
                    {purchases.length === 0 && (
                      <p className="text-center text-gray-500 py-8">No purchases yet. Browse the marketplace!</p>
                    )}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg font-semibold text-[#111827]">Saved Designs</h3>
                    <button onClick={() => setActiveTab('favorites')} className="text-sm text-[#2F6F4E] hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {savedDesigns.slice(0, 3).map((design) => (
                      <div key={design.id} className="flex items-center justify-between p-3 bg-[#F9F7F4] rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                            <Star className="w-5 h-5 text-[#D4AF37]" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#111827]">{design.title}</p>
                            <p className="text-xs text-gray-500">{design.designers?.profiles?.full_name}</p>
                          </div>
                        </div>
                        <Link to={`/marketplace/${design.id}`} className="text-sm text-[#2F6F4E] hover:underline">View</Link>
                      </div>
                    ))}
                    {savedDesigns.length === 0 && (
                      <p className="text-center text-gray-500 py-8">No saved designs. Start browsing!</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">Saved Designs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedDesigns.map((design) => (
                    <Link key={design.id} to={`/marketplace/${design.id}`} className="group">
                      <div className="bg-[#F9F7F4] rounded-lg p-4 card-hover">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                            <Star className="w-6 h-6 text-[#D4AF37]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-[#111827] group-hover:text-[#D4AF37] transition-colors line-clamp-1">{design.title}</p>
                            <p className="text-sm text-gray-500">{design.designers?.profiles?.full_name}</p>
                            <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
                              <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
                            </div>
                          </div>
                          <div className="text-sm font-semibold text-[#D4AF37]">{formatPrice(design.exclusive_price)}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                  {savedDesigns.length === 0 && (
                    <p className="text-center text-gray-500 py-12 col-span-2">No saved designs yet. Browse the marketplace!</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'purchases' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">Purchase History</h3>
                <div className="space-y-3">
                  {purchases.map((purchase) => (
                    <div key={purchase.id} className="flex items-center justify-between p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[#2F6F4E]/10 flex items-center justify-center">
                          <ShoppingCart className="w-6 h-6 text-[#2F6F4E]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#111827]">{purchase.designs?.title}</p>
                          <p className="text-sm text-gray-500">{purchase.designs?.designers?.profiles?.full_name} · {purchase.rights_type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-[#2F6F4E]">{formatPrice(purchase.purchase_price)}</p>
                        <p className="text-xs text-gray-400">{purchase.payment_status}</p>
                      </div>
                    </div>
                  ))}
                  {purchases.length === 0 && (
                    <p className="text-center text-gray-500 py-12">No purchases yet. Browse the marketplace!</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'certificates' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-6">Rights Certificates</h3>
                <div className="space-y-3">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="flex items-center justify-between p-4 bg-[#F9F7F4] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                          <FileText className="w-6 h-6 text-[#D4AF37]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#111827]">{cert.purchases?.designs?.title}</p>
                          <p className="text-sm text-gray-500">Certificate: {cert.certificate_number}</p>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 px-3 py-2 bg-[#D4AF37] text-white text-sm rounded-lg hover:bg-[#b8962e]">
                        <Download className="w-4 h-4" /> Download
                      </button>
                    </div>
                  ))}
                  {certificates.length === 0 && (
                    <p className="text-center text-gray-500 py-12">No certificates yet. Purchase a design to receive your certificate!</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-serif text-lg font-semibold text-[#111827] mb-4">Notifications</h3>
                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div key={n.id} className={`flex items-start gap-3 p-3 rounded-lg ${n.read ? 'bg-gray-50' : 'bg-[#2F6F4E]/5'}`}>
                      <Bell className={`w-4 h-4 mt-0.5 ${n.read ? 'text-gray-400' : 'text-[#2F6F4E]'}`} />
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
