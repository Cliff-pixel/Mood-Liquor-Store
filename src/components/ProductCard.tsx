import React from 'react';
import { Product, Currency } from '../types';
import { ShoppingBag, Eye, Wine } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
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

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onAddToCart,
  onSelectProduct,
}) => {
  const symbol = currencySymbols[currency];
  const rate = currencyRates[currency];
  const convertedPrice = Math.round(product.price * rate);

  return (
    <div className="group relative bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col hover:border-amber-500/40 transition-all duration-300 shadow-xl">
      
      {/* Top Image Container */}
      <div
        className="relative aspect-[4/3] bg-neutral-950 overflow-hidden cursor-pointer"
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            // Fallback if image fails
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?w=800';
          }}
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Category & Volume badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-[11px] font-semibold text-amber-300">
            {product.category}
          </span>
          <span className="px-2 py-1 rounded-md bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-[11px] font-medium text-neutral-300">
            {product.volume}
          </span>
        </div>

        {/* Stock status indicator */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${product.stock > 5 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}`}>
            {product.stock > 5 ? 'In Stock' : `Only ${product.stock} left`}
          </span>
        </div>

        {/* Quick view button overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-950/40 backdrop-blur-[2px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="px-4 py-2 bg-neutral-900/90 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold border border-neutral-700 flex items-center gap-2 shadow-lg"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span>View Tasting Notes</span>
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] tracking-wider uppercase text-neutral-400 font-semibold mb-1">
            {product.abv} ABV · {product.volume}
          </div>
          <h3
            className="text-base font-bold text-white group-hover:text-amber-300 transition-colors cursor-pointer line-clamp-1"
            onClick={() => onSelectProduct(product)}
          >
            {product.name}
          </h3>
          <p className="text-xs text-neutral-400 line-clamp-2 mt-1.5 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Tasting Notes tags (unboxed text separators per design rules) */}
        <div className="pt-3 mt-3 border-t border-neutral-800/80 flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-400">
          {product.tastingNotes.slice(0, 3).map((note, idx) => (
            <React.Fragment key={idx}>
              <span>{note}</span>
              {idx < Math.min(product.tastingNotes.length, 3) - 1 && (
                <span className="text-neutral-600" aria-hidden="true">·</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Price & Add to Cart button */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-neutral-800">
          <div>
            <span className="text-xs text-neutral-400 block">Price</span>
            <span className="text-lg font-extrabold text-amber-400 tabular-nums">
              {symbol}{convertedPrice.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="px-4 py-2.5 bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-neutral-200 font-semibold rounded-xl transition-all text-xs flex items-center gap-2 border border-neutral-700 hover:border-amber-400 shadow-sm"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>

      </div>

    </div>
  );
};
