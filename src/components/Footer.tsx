import React from 'react';
import { Wine, ShieldCheck, Truck, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800/80 text-neutral-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-neutral-800/80">
          
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Wine className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">VELVET & CASK</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Curating exceptional single malts, prestige cognacs, and artisan spirits for connoisseurs worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-3">Boutique Collections</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Rare Scotch & Whisky</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Vintage Champagnes</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Prestige Cognacs</a></li>
              <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Artisanal Tequila & Gin</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-3">Customer Service</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Express Delivery Guarantee</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Authenticity & Sealing</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Corporate & Private Gifting</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Responsible Drinking Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-3">Operating Hours</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Monday – Sunday<br />
              10:00 AM – Midnight<br /><br />
              <strong className="text-amber-400">Express Delivery:</strong> Available across all metropolitan zones within 45 minutes.
            </p>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} Velvet & Cask Liquor Boutique. All rights reserved. Please enjoy responsibly. 21+ only.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Licensing</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
