import React, { useState, useMemo } from 'react';
import { Product, Currency } from '../types';
import { ProductGroup, groupProducts } from '../utils/productGroups';
import { ProductCard } from './ProductCard';
import { Search, Wine, Compass } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  currency: Currency;
  onAddToCart: (product: Product) => void;
  onSelectGroup: (group: ProductGroup, selectedVariantId?: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeTab: string;
}

const categories = [
  'All',
  'Whisky',
  'Cognac',
  'Vodka',
  'Gin',
  'Rum',
  'Tequila',
  'Wines',
  'Champagne',
  'Beer and Cider',
  'Spirits and Liqueurs',
  'Mixers and Soft Drinks'
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  currency,
  onAddToCart,
  onSelectGroup,
  searchQuery,
  setSearchQuery,
  activeTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'name'>('featured');

  const productGroups = useMemo(() => groupProducts(products), [products]);

  const filteredGroups = productGroups.filter((g) => {
    const matchesCategory = selectedCategory === 'All' || g.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q ||
                          g.name.toLowerCase().includes(q) ||
                          g.description.toLowerCase().includes(q) ||
                          g.tastingNotes.some(n => n.toLowerCase().includes(q)) ||
                          g.variants.some(v => v.name.toLowerCase().includes(q) || v.volume.toLowerCase().includes(q));
    const matchesTab = activeTab === 'featured' ? g.isFeatured : true;
    return matchesCategory && matchesSearch && matchesTab;
  }).sort((a, b) => {
    const aMin = Math.min(...a.variants.map((v) => v.price));
    const bMin = Math.min(...b.variants.map((v) => v.price));
    if (sortBy === 'price-low') return aMin - bMin;
    if (sortBy === 'price-high') return bMin - aMin;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  return (
    <section className="py-16 bg-neutral-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Shop by Category Section */}
        {activeTab !== 'featured' && (
          <div id="categories-grid" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Shop by Category
                </h2>
                <p className="text-sm text-neutral-400 mt-1">
                  Explore our carefully sorted collections for every occasion.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {categories.slice(1).map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(isSelected ? 'All' : cat)}
                    className={`group relative p-4 rounded-2xl border text-left transition-all overflow-hidden flex flex-col justify-between h-28 ${
                      isSelected
                        ? 'bg-gradient-to-br from-red-950/60 to-neutral-900 border-amber-500 shadow-lg shadow-amber-500/10'
                        : 'bg-neutral-900/80 border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900'
                    }`}
                  >
                    <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-colors" />
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Category</span>
                    <span className="text-sm sm:text-base font-extrabold text-white group-hover:text-amber-300 transition-colors">
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Catalog Main Header & Search */}
        <div className="space-y-8 pt-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-neutral-800">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeTab === 'featured' ? 'Featured Rarities' : selectedCategory === 'All' ? 'All Available Drinks' : `${selectedCategory} Collection`}
              </h2>
              <p className="text-sm text-neutral-400 mt-1">
                Showing {filteredGroups.length} drinks ready for fast delivery.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Search Input */}
              <div className="relative flex-1 md:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search whiskies, vodkas, gins..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 pl-10 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-500/50"
                />
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-amber-500/50"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredGroups.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredGroups.map((group) => (
                <ProductCard
                  key={group.key}
                  group={group}
                  currency={currency}
                  onAddToCart={onAddToCart}
                  onSelectGroup={onSelectGroup}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-neutral-900/50 rounded-3xl border border-neutral-800">
              <Wine className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white">No drinks found in this category</h3>
              <p className="text-sm text-neutral-400 mt-1">
                Try clearing your search query or picking another category.
              </p>
            </div>
          )}
        </div>

        {/* The 24 Experience Section */}
        <div id="experience" className="rounded-3xl bg-gradient-to-r from-neutral-900 via-neutral-900 to-red-950/40 border border-neutral-800 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
                <Compass className="w-3.5 h-3.5" />
                <span>Chill & Vibe Spaces</span>
              </div>
              <h3 className="text-3xl font-black text-white tracking-tight">
                Experience The 24 Chill Lounges
              </h3>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                Beyond rapid home deliveries, step into our physical chill-and-vibe spaces designed for connoisseurs. Enjoy curated tasting sessions, ambient music, and exclusive vintage reserves in an intimate atmosphere.
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/?text=Hello%2024%20Online%20Liquor%20Store,%20I%20would%20like%20to%20inquire%20about%20visiting%20The%2024%20Experience%20lounge."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-xl text-xs border border-neutral-700 transition-all shadow-md"
                >
                  <span>Book Lounge Reservation</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
                <img src="/assets/aistudio/IMG-20261207-WA0013_0ae1d8ae.jpg" alt="Lounge Champagne" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
                <img src="/assets/aistudio/IMG-20261207-WA0019_a0722f5c.jpg" alt="Lounge Tequila" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
