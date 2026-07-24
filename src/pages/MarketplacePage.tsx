import { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Design, Category } from '../lib/supabase';
import {
  Search, SlidersHorizontal, Heart, Eye, Star, X, ArrowUpDown, Grid3X3, List
} from 'lucide-react';

export function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const searchQuery = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || '';
  const selectedRights = searchParams.get('rights') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const verified = searchParams.get('verified') === 'true';
  const sortBy = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page') || '1');
  const [totalCount, setTotalCount] = useState(0);
  const perPage = 24;

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from('designs')
      .select('*, designers!inner(*, profiles(*), designer_badges(badges(*))), categories(*)', { count: 'exact' })
      .eq('status', 'approved');

    if (searchQuery) {
      query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
    }
    if (selectedCategory) {
      query = query.eq('categories.name', selectedCategory);
    }
    if (selectedRights) {
      if (selectedRights === 'exclusive') {
        query = query.in('rights_type', ['exclusive', 'both']);
      } else if (selectedRights === 'non_exclusive') {
        query = query.in('rights_type', ['non_exclusive', 'both']);
      }
    }
    if (minPrice) {
      query = query.gte('exclusive_price', parseInt(minPrice));
    }
    if (maxPrice) {
      query = query.lte('exclusive_price', parseInt(maxPrice));
    }
    if (verified) {
      query = query.eq('designers.verification_status', 'verified');
    }

    if (sortBy === 'newest') {
      query = query.order('created_at', { ascending: false });
    } else if (sortBy === 'popular') {
      query = query.order('saves', { ascending: false });
    } else if (sortBy === 'price_low') {
      query = query.order('exclusive_price', { ascending: true });
    } else if (sortBy === 'price_high') {
      query = query.order('exclusive_price', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const from = (page - 1) * perPage;
    const to = from + perPage - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    if (!error) {
      setDesigns(data || []);
      setTotalCount(count || 0);
    }
    setLoading(false);
  }, [searchQuery, selectedCategory, selectedRights, minPrice, maxPrice, verified, sortBy, page]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    supabase.from('categories').select('*').then(({ data }) => {
      if (data) setCategories(data);
    });
  }, []);

  const totalPages = Math.ceil(totalCount / perPage);

  const formatPrice = (price: number | null) => {
    if (!price || price === 0) return null;
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams({ search: searchQuery }));
  };

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-[#111827]">Marketplace</h1>
          <p className="text-gray-500 mt-1">Discover original South African fashion designs</p>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => updateFilter('search', e.target.value)}
                placeholder="Search designs, designers, categories..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
              />
            </div>
            {/* Sort & View */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => updateFilter('sort', e.target.value)}
                  className="appearance-none pl-4 pr-10 py-3 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm bg-white cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="popular">Most Popular</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </select>
                <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-200 hover:border-[#D4AF37] text-sm font-medium transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
                {(selectedCategory || selectedRights || minPrice || maxPrice || verified) && (
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                )}
              </button>
              <div className="hidden sm:flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button onClick={() => setViewMode('grid')} className={`p-3 ${viewMode === 'grid' ? 'bg-[#D4AF37] text-white' : 'text-gray-400'}`}>
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-3 ${viewMode === 'list' ? 'bg-[#D4AF37] text-white' : 'text-gray-400'}`}>
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          {filtersOpen && (
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => updateFilter('category', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Rights Type</label>
                <select
                  value={selectedRights}
                  onChange={(e) => updateFilter('rights', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                >
                  <option value="">All Rights</option>
                  <option value="exclusive">Exclusive</option>
                  <option value="non_exclusive">Non-Exclusive</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Price Range</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => updateFilter('minPrice', e.target.value)}
                    placeholder="Min"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => updateFilter('maxPrice', e.target.value)}
                    placeholder="Max"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#D4AF37] focus:outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Verification</label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verified}
                    onChange={(e) => updateFilter('verified', e.target.checked ? 'true' : '')}
                    className="w-4 h-4 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                  <span className="text-sm text-gray-600">Verified designers only</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Active Filters */}
        {(selectedCategory || selectedRights || minPrice || maxPrice || verified) && (
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-sm text-gray-500">Active filters:</span>
            {selectedCategory && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-sm rounded-full">
                {selectedCategory} <button onClick={() => updateFilter('category', '')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedRights && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-sm rounded-full">
                {selectedRights === 'exclusive' ? 'Exclusive' : 'Non-Exclusive'} <button onClick={() => updateFilter('rights', '')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {(minPrice || maxPrice) && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-sm rounded-full">
                {minPrice || '0'} - {maxPrice || '∞'} <button onClick={() => { updateFilter('minPrice', ''); updateFilter('maxPrice', ''); }}><X className="w-3 h-3" /></button>
              </span>
            )}
            {verified && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-sm rounded-full">
                Verified <button onClick={() => updateFilter('verified', '')}><X className="w-3 h-3" /></button>
              </span>
            )}
            <button onClick={clearFilters} className="text-sm text-gray-500 hover:text-[#D4AF37] ml-2">
              Clear all
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-4">
          <span className="text-sm text-gray-500">{totalCount} designs found</span>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="aspect-fashion bg-gray-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : designs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-semibold text-[#111827] mb-2">No designs found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6' : 'space-y-4'}>
            {designs.map((design) => (
              <DesignCard key={design.id} design={design} formatPrice={formatPrice} viewMode={viewMode} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => updateFilter('page', String(Math.max(1, page - 1)))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#D4AF37]"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(1, Math.min(page - 2 + i, totalPages - 4 + i));
              if (pageNum > totalPages) return null;
              return (
                <button
                  key={pageNum}
                  onClick={() => updateFilter('page', String(pageNum))}
                  className={`w-10 h-10 rounded-lg text-sm font-medium ${page === pageNum ? 'bg-[#D4AF37] text-white' : 'border border-gray-200 hover:border-[#D4AF37]'}`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => updateFilter('page', String(Math.min(totalPages, page + 1)))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#D4AF37]"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DesignCard({ design, formatPrice, viewMode }: { design: Design; formatPrice: (p: number | null) => string | null; viewMode: 'grid' | 'list' }) {
  if (viewMode === 'list') {
    return (
      <Link to={`/marketplace/${design.id}`} className="group flex gap-4 bg-white rounded-xl p-4 border border-gray-100 hover:border-[#D4AF37] transition-colors">
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-lg bg-[#F9F7F4] flex items-center justify-center shrink-0">
          <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
            <Star className="w-6 h-6 text-[#D4AF37]" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#111827] group-hover:text-[#D4AF37] transition-colors">
                {design.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{design.designers?.profiles?.full_name}</p>
              <p className="text-sm text-gray-400 mt-1 line-clamp-2">{design.description}</p>
            </div>
            <div className="text-right shrink-0 ml-4">
              {design.exclusive_price && design.exclusive_price > 0 && (
                <div className="text-lg font-semibold text-[#D4AF37]">{formatPrice(design.exclusive_price)}</div>
              )}
              {design.non_exclusive_price && design.non_exclusive_price > 0 && (
                <div className="text-sm text-gray-400">{formatPrice(design.non_exclusive_price)} non-excl.</div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
            <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {design.views}</span>
            <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {design.saves}</span>
            <span className="px-2 py-1 bg-gray-100 rounded text-xs">{design.categories?.name}</span>
            <span className="px-2 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded text-xs">{design.rights_type === 'both' ? 'Exclusive & Non-Exclusive' : design.rights_type === 'exclusive' ? 'Exclusive Only' : 'Non-Exclusive'}</span>
          </div>
        </div>
      </Link>
    );
  }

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
            <div className="absolute top-3 left-3 px-2 py-1 bg-[#D4AF37] text-white text-xs font-medium rounded">Featured</div>
          )}
          {design.rights_type === 'exclusive' && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-[#111827] text-white text-xs font-medium rounded">Exclusive</div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-serif text-base font-semibold text-[#111827] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
            {design.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{design.designers?.profiles?.full_name}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {design.views}</span>
              <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {design.saves}</span>
            </div>
            <div className="text-right">
              {design.exclusive_price && design.exclusive_price > 0 && (
                <div className="text-sm font-semibold text-[#D4AF37]">{formatPrice(design.exclusive_price)}</div>
              )}
              {design.non_exclusive_price && design.non_exclusive_price > 0 && (
                <div className="text-xs text-gray-400">{formatPrice(design.non_exclusive_price)} non-excl.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
