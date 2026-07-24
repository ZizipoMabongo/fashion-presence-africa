import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Designer } from '../lib/supabase';
import { Shield, MapPin, Star } from 'lucide-react';

export function DesignersPage() {
  const [designers, setDesigners] = useState<Designer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'verified' | 'featured'>('all');

  useEffect(() => {
    const load = async () => {
      let query = supabase.from('designers').select('*, profiles(*), designer_badges(badges(*))');
      if (filter === 'verified') {
        query = query.eq('verification_status', 'verified');
      } else if (filter === 'featured') {
        query = query.eq('featured', true);
      }
      const { data } = await query.order('created_at', { ascending: false });
      setDesigners(data || []);
      setLoading(false);
    };
    load();
  }, [filter]);

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-[#111827]">Designers</h1>
          <p className="text-gray-500 mt-1">Discover South African creative talent</p>
        </div>

        <div className="flex items-center gap-2 mb-6">
          {(['all', 'verified', 'featured'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                filter === f ? 'bg-[#D4AF37] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#D4AF37]'
              }`}
            >
              {f === 'all' ? 'All Designers' : f === 'verified' ? 'Verified' : 'Featured'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 animate-pulse">
                <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-4" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {designers.map((designer) => (
              <Link key={designer.id} to={`/designers/${designer.id}`} className="group">
                <div className="bg-white rounded-xl p-6 border border-gray-100 card-hover text-center">
                  <div className="w-20 h-20 rounded-full bg-[#D4AF37] mx-auto mb-4 flex items-center justify-center text-white text-2xl font-serif font-bold">
                    {designer.profiles?.full_name?.charAt(0) || 'D'}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#111827] group-hover:text-[#D4AF37] transition-colors">
                    {designer.brand_name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{designer.profiles?.full_name}</p>
                  <div className="flex items-center justify-center gap-3 mt-2 text-sm text-gray-400">
                    {designer.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {designer.location}</span>}
                    {designer.specialization && <span>{designer.specialization}</span>}
                  </div>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    {designer.verification_status === 'verified' && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#2F6F4E]/10 text-[#2F6F4E] text-xs rounded-full">
                        <Shield className="w-3 h-3" /> Verified
                      </span>
                    )}
                    {designer.featured && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs rounded-full">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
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
