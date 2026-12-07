import React from 'react';
import { Wine, ShoppingBag, ClipboardList, ShieldCheck, Sparkles, PlusCircle, Search } from 'lucide-react';
import { CartItem, Currency } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenOwnerStudio: () => void;
  onOpenSommelier: () => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  onOpenCart,
  onOpenOrders,
  onOpenOwnerStudio,
  onOpenSommelier,
  currency,
  setCurrency,
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
}) => {
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('catalog')}>
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner">
            <Wine className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              VELVET & CASK
            </span>
            <span className="block text-[10px] tracking-widest uppercase text-neutral-400 font-medium">
              Fine Spirits & Delivery
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-300">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'catalog' ? 'border-amber-400 text-amber-400' : 'border-transparent'}`}
          >
            Catalog
          </button>
          <button
            onClick={() => setActiveTab('featured')}
            className={`hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'featured' ? 'border-amber-400 text-amber-400' : 'border-transparent'}`}
          >
            Featured Rarities
          </button>
          <button
            onClick={onOpenSommelier}
            className="flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Sommelier</span>
          </button>
        </nav>

        {/* Zone 3: Actions & Controls */}
        <div className="flex items-center gap-4 shrink-0">
          
          {/* Currency Switcher */}
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500/50"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="KES">KES (KSh)</option>
          </select>

          {/* Owner Upload Studio Button */}
          <button
            onClick={onOpenOwnerStudio}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-300 bg-neutral-900 border border-amber-500/30 rounded-lg hover:bg-neutral-800 transition-all shadow-sm"
          >
            <PlusCircle className="w-4 h-4 text-amber-400" />
            <span>Owner Studio</span>
          </button>

          {/* Orders Tracking Button */}
          <button
            onClick={onOpenOrders}
            className="p-2.5 text-neutral-300 hover:text-amber-400 bg-neutral-900 border border-neutral-800 rounded-lg transition-colors relative"
            title="My Orders & Delivery Tracker"
          >
            <ClipboardList className="w-5 h-5" />
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-semibold rounded-lg shadow-lg shadow-amber-500/20 transition-all text-xs"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalCartCount > 0 && (
              <span className="bg-neutral-950 text-amber-400 text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
