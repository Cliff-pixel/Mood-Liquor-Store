import React, { useState } from 'react';
import { Product, Currency } from '../types';
import { X, ShoppingBag, Wine, ShieldCheck, Sparkles, Plus, Minus } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  currency: Currency;
}

const currencySymbols: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  KES: 'KSh ',
};

const currencyRates: Record<Currency, number> = {
  USD: 1 / 130,
  EUR: 0.95 / 130,
  GBP: 0.8 / 130,
  KES: 1,
};

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  currency,
}) => {
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) return null;

  const symbol = currencySymbols[currency];
  const rate = currencyRates[currency];
  const convertedPrice = Math.round(product.price * rate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-950/80 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image */}
        <div className="relative bg-neutral-950 aspect-[4/3] md:aspect-auto flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-h-[450px] w-full object-contain drop-shadow-2xl"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-lg bg-neutral-900/90 border border-neutral-800 text-xs font-bold text-amber-300">
              {product.category}
            </span>
          </div>
        </div>

        {/* Right: Details & Purchase */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                {product.volume} · {product.abv} ABV
              </div>
              <h2 className="text-2xl font-extrabold text-white mt-1">
                {product.name}
              </h2>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {product.description}
            </p>

            {/* Tasting Notes */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                Tasting Notes & Profile
              </h4>
              <div className="flex flex-wrap gap-2">
                {product.tastingNotes.map((note, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-neutral-800/80 border border-neutral-700 text-neutral-200 text-xs rounded-xl font-medium"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Authenticity & Delivery info */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-neutral-950/60 border border-neutral-800">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs text-neutral-300">Sealed & Certified</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-neutral-950/60 border border-neutral-800">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs text-neutral-300">Express Delivery</span>
              </div>
            </div>
          </div>

          {/* Pricing & Add to Cart Controls */}
          <div className="pt-6 mt-6 border-t border-neutral-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-neutral-400 block">Total Price</span>
                <span className="text-2xl font-extrabold text-amber-400 tabular-nums">
                  {symbol}{(convertedPrice * quantity).toLocaleString()}
                </span>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center gap-3 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-1.5">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 text-neutral-400 hover:text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold text-white w-6 text-center tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 text-neutral-400 hover:text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                onAddToCart(product, quantity);
                onClose();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all text-sm flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add {quantity} to Cart · {symbol}{(convertedPrice * quantity).toLocaleString()}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
