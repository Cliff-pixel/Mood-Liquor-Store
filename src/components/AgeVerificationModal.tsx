import React, { useState } from 'react';
import { Wine, ShieldCheck } from 'lucide-react';

interface AgeVerificationModalProps {
  onVerified: () => void;
}

export const AgeVerificationModal: React.FC<AgeVerificationModalProps> = ({ onVerified }) => {
  const [error, setError] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/95 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto text-amber-400">
          <Wine className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Age Verification Required</h2>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Welcome to Velvet & Cask. You must be of legal drinking age (21+) in your jurisdiction to enter our boutique storefront.
          </p>
        </div>

        {error && (
          <p className="text-xs text-red-400 font-semibold">
            You must be at least 21 years of age to access this boutique.
          </p>
        )}

        <div className="space-y-3 pt-2">
          <button
            onClick={onVerified}
            className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl text-xs shadow-lg transition-all"
          >
            I am 21 Years or Older — Enter Boutique
          </button>
          
          <button
            onClick={() => setError(true)}
            className="w-full py-3 bg-neutral-950 hover:bg-neutral-800 text-neutral-400 border border-neutral-800 font-semibold rounded-xl text-xs transition-all"
          >
            I am Under 21
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 pt-2">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-500/70" />
          <span>Please enjoy our artisanal spirits responsibly.</span>
        </div>

      </div>
    </div>
  );
};
