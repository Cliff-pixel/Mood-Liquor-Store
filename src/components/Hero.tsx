import React from 'react';
import { Sparkles, ShieldCheck, Truck, Clock, PlusCircle, Wine } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onOpenOwnerStudio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onOpenOwnerStudio }) => {
  return (
    <div className="relative overflow-hidden bg-neutral-950 border-b border-neutral-800/80">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-neutral-950/80 to-neutral-950 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-red-300 text-xs font-semibold tracking-wide shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Your Drinks · Your Space · Your Vibe</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] text-balance">
              Your Favourite Drinks, <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Delivered Instantly.
              </span>
            </h1>

            <p className="text-neutral-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Welcome to 24 Online Liquor Store. Premium liquor shopping, convenient 45-minute home delivery, and stylish social experiences for every celebration.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExplore}
                className="px-7 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-2xl shadow-xl shadow-amber-500/20 transition-all text-sm flex items-center gap-2"
              >
                <Wine className="w-4 h-4" />
                <span>Explore Drinks & Order Now</span>
              </button>
              
              <button
                onClick={onOpenOwnerStudio}
                className="px-6 py-4 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 font-semibold rounded-2xl transition-all text-sm flex items-center gap-2 shadow-sm"
              >
                <PlusCircle className="w-4 h-4 text-amber-400" />
                <span>Owner Studio</span>
              </button>
            </div>

            {/* Feature badges row */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-neutral-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400 shadow-inner">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">45-Min Delivery</div>
                  <div className="text-[11px] text-neutral-400">Rapid home dispatch</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400 shadow-inner">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">100% Genuine</div>
                  <div className="text-[11px] text-neutral-400">Sealed & Certified</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400 shadow-inner">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">24/7 Service</div>
                  <div className="text-[11px] text-neutral-400">Always available</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase Grid */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-600/30 via-amber-500/30 to-amber-700/20 blur-xl opacity-70" />
              <div className="relative rounded-3xl bg-neutral-900/90 border border-neutral-800 p-4 shadow-2xl backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
                    <img
                      src="/assets/aistudio/IMG-20261207-WA0010_2c99538d.jpg"
                      alt="Don Julio 1942"
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent flex items-end p-3.5">
                      <span className="text-xs font-bold text-amber-300">Don Julio 1942 Añejo</span>
                    </div>
                  </div>

                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
                    <img
                      src="/assets/aistudio/IMG-20261207-WA0044_7a1cc485.jpg"
                      alt="Glenfiddich 18"
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent flex items-end p-3.5">
                      <span className="text-xs font-bold text-amber-300">Glenfiddich 18 Small Batch</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 relative aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
                  <img
                    src="/assets/aistudio/IMG-20261207-WA0030_03de36b8.jpg"
                    alt="Cognac Collection"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent flex items-end p-3.5">
                    <span className="text-xs font-bold text-amber-300">Prestige Cognac Master Cellar</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
