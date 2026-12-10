import React from 'react';
import { ShoppingBag, ClipboardList, PlusCircle, MessageCircle, Home, Grid } from 'lucide-react';
import { CartItem, Currency } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenOwnerStudio: () => void;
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
  currency,
  setCurrency,
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
}) => {
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-40 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer group shrink-0" onClick={() => setActiveTab('catalog')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-amber-500/40 shadow-md group-hover:scale-105 transition-transform bg-neutral-900 shrink-0">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_27e2mh27e2mh27e2_f3ed2b75.jpeg"
                alt="24 Online Liquor Store Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="text-sm sm:text-base lg:text-lg font-black tracking-wider bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent block">
                24 ONLINE LIQUOR
              </span>
              <span className="hidden sm:block text-[9px] tracking-widest uppercase text-neutral-400 font-semibold mt-0.5">
                Your Drinks · Your Space · Your Vibe
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-300">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`hover:text-amber-400 transition-colors whitespace-nowrap pb-1 border-b-2 ${activeTab === 'catalog' ? 'border-amber-400 text-amber-400' : 'border-transparent'}`}
            >
              Catalog
            </button>
            <button
              onClick={() => setActiveTab('featured')}
              className={`hover:text-amber-400 transition-colors whitespace-nowrap pb-1 border-b-2 ${activeTab === 'featured' ? 'border-amber-400 text-amber-400' : 'border-transparent'}`}
            >
              Featured Rarities
            </button>
            <a
              href="#experience"
              className="hover:text-amber-400 transition-colors whitespace-nowrap pb-1 border-b-2 border-transparent"
            >
              The 24 Experience
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Currency Selector */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs rounded-xl px-2 py-2 focus:outline-none focus:border-amber-500/50"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="KES">KES (KSh)</option>
            </select>

            {/* WhatsApp Support button */}
            <a
              href="https://wa.me/?text=Hello%2024%20Online%20Liquor%20Store,%20I%20would%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 rounded-xl hover:bg-emerald-900/40 transition-all"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            {/* Owner Studio button */}
            <button
              onClick={onOpenOwnerStudio}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-300 bg-neutral-900 border border-amber-500/30 rounded-xl hover:bg-neutral-800 transition-all shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span>Studio</span>
            </button>

            {/* Orders Tracker */}
            <button
              onClick={onOpenOrders}
              className="p-2 text-neutral-300 hover:text-amber-400 bg-neutral-900 border border-neutral-800 rounded-xl transition-colors relative"
              title="Orders & Tracker"
            >
              <ClipboardList className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {totalCartCount > 0 && (
                <span className="bg-neutral-950 text-amber-400 text-[11px] font-bold px-1.5 py-0.5 rounded-full">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-lg border-t border-neutral-800 px-4 py-2.5 flex items-center justify-around text-xs">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'catalog' ? 'text-amber-400 font-bold' : 'text-neutral-400'}`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
        <button
          onClick={() => {
            setActiveTab('catalog');
            const el = document.getElementById('categories-grid');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-1 text-neutral-400 hover:text-amber-400"
        >
          <Grid className="w-4 h-4" />
          <span>Categories</span>
        </button>
        <button
          onClick={onOpenOrders}
          className="flex flex-col items-center gap-1 text-neutral-400 hover:text-amber-400"
        >
          <ClipboardList className="w-4 h-4" />
          <span>Orders</span>
        </button>
        <button
          onClick={onOpenOwnerStudio}
          className="flex flex-col items-center gap-1 text-neutral-400 hover:text-amber-400"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Studio</span>
        </button>
      </div>
    </>
  );
};
