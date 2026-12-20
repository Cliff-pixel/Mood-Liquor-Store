import React, { useState, useEffect } from 'react';
import { Product, Currency } from '../types';
import { ProductGroup, formatVolume } from '../utils/productGroups';
import { X, ShoppingBag, Wine, ShieldCheck, Sparkles, Plus, Minus } from 'lucide-react';

interface ProductDetailModalProps {
  group: ProductGroup | null;
  initialVariantId?: string | null;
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
  group,
  initialVariantId,
  onClose,
  onAddToCart,
  currency,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (group) {
      const validInitial =
        initialVariantId && group.variants.some((v) => v.id === initialVariantId)
          ? initialVariantId
          : group.variants[0].id;
      setSelectedVariantId(validInitial);
      setQuantity(1);
    }
  }, [group, initialVariantId]);

  if (!group) return null;

  const selectedVariant =
    group.variants.find((v) => v.id === selectedVariantId) ?? group.variants[0];
  const hasMultipleSizes = group.variants.length > 1;

  const symbol = currencySymbols[currency];
  const rate = currencyRates[currency];
  const convertedPrice = Math.round(selectedVariant.price * rate);
  const displayImage = selectedVariant.image?.trim() || group.image;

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
          {displayImage ? (
            <img
              src={displayImage}
              alt={group.name}
              referrerPolicy="no-referrer"
              className="max-h-[450px] w-full object-contain drop-shadow-2xl"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-neutral-500">
              <Wine className="w-16 h-16 text-amber-500/35" />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Image pending upload
              </span>
            </div>
          )}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-lg bg-neutral-900/90 border border-neutral-800 text-xs font-bold text-amber-300">
              {group.category}
            </span>
          </div>
        </div>

        {/* Right: Details & Purchase */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                {formatVolume(selectedVariant.volume)} · {selectedVariant.abv || group.abv} ABV
              </div>
              <h2 className="text-2xl font-extrabold text-white mt-1">
                {group.name}
              </h2>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {group.description}
            </p>

            {/* Size Selector when multiple sizes exist */}
            {hasMultipleSizes && (
              <div className="space-y-2 pt-1">
                <h4 className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                  Choose Bottle Size
                </h4>
                <div className={`grid gap-2.5 ${group.variants.length === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'}`}>
                  {group.variants.map((variant) => {
                    const isActive = variant.id === selectedVariant.id;
                    const vPrice = Math.round(variant.price * rate);
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          isActive
                            ? 'bg-amber-500/15 border-amber-500 shadow-sm shadow-amber-500/10'
                            : 'bg-neutral-950/70 border-neutral-800 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-amber-300' : 'text-neutral-300'}`}>
                            {formatVolume(variant.volume)}
                          </span>
                          <span className="text-[10px] text-neutral-500">
                            {variant.stock > 0 ? `${variant.stock} left` : 'Out'}
                          </span>
                        </div>
                        <span className={`block text-base font-extrabold tabular-nums mt-1 ${isActive ? 'text-amber-400' : 'text-white'}`}>
                          {symbol}{vPrice.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tasting Notes */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                Tasting Notes & Profile
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.tastingNotes.map((note, idx) => (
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
                <span className="text-xs text-neutral-400 block">Total Price ({formatVolume(selectedVariant.volume)})</span>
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
                onAddToCart({ ...selectedVariant, image: displayImage }, quantity);
                onClose();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all text-sm flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add {quantity} × {formatVolume(selectedVariant.volume)} · {symbol}{(convertedPrice * quantity).toLocaleString()}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
