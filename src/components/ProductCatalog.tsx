import React, { useState } from 'react';
import { Product, Currency } from '../types';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, Wine, Sparkles } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  currency: Currency;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeTab: string;
}

const categories = ['All', 'Whisky', 'Champagne', 'Cognac', 'Tequila', 'Gin', 'Wine'];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  currency,
  onAddToCart,
  onSelectProduct,
  searchQuery,
  setSearchQuery,
  activeTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'name'>('featured');

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tastingNotes.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesTab = activeTab === 'featured' ? p.isFeatured : true;
    return matchesCategory && matchesSearch && matchesTab;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  return (
    <section className="py-16 bg-neutral-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10 pb-6 border-b border-neutral-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {activeTab === 'featured' ? 'Featured Rarities' : 'Curated Liquor Catalog'}
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Browse our master collection of exquisite bottles available for immediate delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search whisky, cognac, tequila..."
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

        {/* Category Filter Pills (Functional Buttons) */}
        {activeTab !== 'featured' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-neutral-900/50 rounded-2xl border border-neutral-800">
            <Wine className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white">No drinks found</h3>
            <p className="text-sm text-neutral-400 mt-1">
              Try adjusting your search query or selecting a different category.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
