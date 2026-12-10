import React from 'react';
import { Wine, ShieldCheck, Truck, Clock, MessageCircle, Lock } from 'lucide-react';

interface FooterProps {
  onOpenOwnerStudio: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOwnerStudio }) => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800/80 text-neutral-400 py-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-800/80">
          
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-500/40 bg-neutral-900 shadow-md">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_27e2mh27e2mh27e2_f3ed2b75.jpeg"
                  alt="24 Online Liquor Store Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-base font-black text-white tracking-tight">24 ONLINE LIQUOR</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed font-medium">
              Your Drinks. Your Space. Your Vibe. Premium liquor shopping and 45-minute home delivery.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/?text=Hello%2024%20Online%20Liquor%20Store,%20I%20would%20like%20assistance%20with%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 rounded-xl hover:bg-emerald-900/40 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Customer Support</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-4">Liquor Collections</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#categories-grid" className="hover:text-amber-400 transition-colors">Whisky & Scotch</a></li>
              <li><a href="#categories-grid" className="hover:text-amber-400 transition-colors">Vodka, Gin & Rum</a></li>
              <li><a href="#categories-grid" className="hover:text-amber-400 transition-colors">Tequila & Mezcals</a></li>
              <li><a href="#categories-grid" className="hover:text-amber-400 transition-colors">Wines & Champagnes</a></li>
              <li><a href="#categories-grid" className="hover:text-amber-400 transition-colors">Beer, Cider & Mixers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-4">Customer Care</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#" className="hover:text-amber-400 transition-colors">45-Minute Express Delivery</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Authenticity Guarantee</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">The 24 Experience Lounges</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Responsible Drinking Policy (21+)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-white font-bold mb-4">Operating Hours</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Open 24 Hours / 7 Days a Week<br /><br />
              <strong className="text-amber-400">Express Delivery:</strong> Available across all metropolitan zones within 45 minutes.
            </p>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} 24 Online Liquor Store. Your Drinks. Your Space. Your Vibe. Please enjoy responsibly. 21+ only.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <button
              onClick={onOpenOwnerStudio}
              className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-amber-400 transition-colors"
              title="Owner Studio Access"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Owner Studio</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
