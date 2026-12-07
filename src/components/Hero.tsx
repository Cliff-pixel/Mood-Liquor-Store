import React from 'react';
import { Sparkles, ShieldCheck, Truck, Clock, PlusCircle } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onOpenOwnerStudio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onOpenOwnerStudio }) => {
  return (
    <div className="relative overflow-hidden bg-neutral-950 border-b border-neutral-800/80">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-neutral-950/60 to-neutral-950 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Curated Boutique Collection · 2026 Edition</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] text-balance">
              Exceptional Spirits. <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Delivered With Distinction.
              </span>
            </h1>

            <p className="text-neutral-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Explore rare single malts, prestige cognacs, vintage champagnes, and artisan tequilas. Hand-selected for true connoisseurs and delivered safely to your doorstep within 45 minutes.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExplore}
                className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all text-sm"
              >
                Explore Catalog
              </button>
              
              <button
                onClick={onOpenOwnerStudio}
                className="px-6 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 font-semibold rounded-xl transition-all text-sm flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4 text-amber-400" />
                <span>Upload New Drink</span>
              </button>
            </div>

            {/* Feature badges row */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-neutral-800/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Rapid Delivery</div>
                  <div className="text-[11px] text-neutral-400">Within 45 mins</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">100% Authentic</div>
                  <div className="text-[11px] text-neutral-400">Sealed & Certified</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Open Daily</div>
                  <div className="text-[11px] text-neutral-400">10:00 AM – Midnight</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase Grid */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 to-amber-700/20 blur-xl opacity-70" />
              <div className="relative rounded-2xl bg-neutral-900/90 border border-neutral-800 p-3 shadow-2xl backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800">
                    <img
                      src="/public/assets/aistudio/IMG-20261207-WA0010_2c99538d.jpg"
                      alt="Don Julio 1942"
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex items-end p-3">
                      <span className="text-xs font-semibold text-amber-300">Don Julio 1942</span>
                    </div>
                  </div>

                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800">
                    <img
                      src="/public/assets/aistudio/IMG-20261207-WA0044_7a1cc485.jpg"
                      alt="Glenfiddich 18"
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex items-end p-3">
                      <span className="text-xs font-semibold text-amber-300">Glenfiddich 18</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 relative aspect-[16/9] rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800">
                  <img
                    src="/public/assets/aistudio/IMG-20261207-WA0030_03de36b8.jpg"
                    alt="Cognac Collection"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-semibold text-amber-300">Prestige Cognac Master Cellar</span>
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
