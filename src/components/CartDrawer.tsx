import React from 'react';
import { CartItem, Currency } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Wine } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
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

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  currency,
}) => {
  if (!isOpen) return null;

  const symbol = currencySymbols[currency];
  const rate = currencyRates[currency];

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const convertedSubtotal = Math.round(subtotal * rate);
  const deliveryFee = subtotal > 150 ? 0 : 10;
  const convertedDeliveryFee = Math.round(deliveryFee * rate);
  const convertedTotal = convertedSubtotal + convertedDeliveryFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-neutral-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-900 border-l border-neutral-800 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="text-base font-bold text-white">Your Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <ShoppingBag className="w-12 h-12 text-neutral-600 mx-auto" />
                <h3 className="text-base font-bold text-white">Your cart is empty</h3>
                <p className="text-xs text-neutral-400">Add classy spirits or wines from our catalog to get started.</p>
              </div>
            ) : (
              cart.map((item) => {
                const itemPrice = Math.round(item.product.price * rate);
                return (
                  <div key={item.product.id} className="flex gap-4 p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800">
                    {item.product.image?.trim() ? (
                      <img
                        src={item.product.image.trim()}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 object-cover rounded-xl bg-neutral-900 shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                        <Wine className="w-6 h-6 text-amber-500/40" />
                      </div>
                    )}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-bold text-white line-clamp-1">{item.product.name}</h4>
                          <span className="text-[11px] text-neutral-400">{item.product.volume}</span>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-neutral-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs font-extrabold text-amber-400 tabular-nums">
                          {symbol}{(itemPrice * item.quantity).toLocaleString()}
                        </span>

                        <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="text-neutral-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white w-5 text-center tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="text-neutral-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-neutral-950 border-t border-neutral-800 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium tabular-nums">{symbol}{convertedSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Express Delivery (Free over {symbol}{Math.round(150 * rate)})</span>
                  <span className="text-white font-medium tabular-nums">
                    {deliveryFee === 0 ? 'FREE' : `${symbol}${convertedDeliveryFee.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-neutral-800">
                  <span>Total</span>
                  <span className="text-amber-400 tabular-nums">{symbol}{convertedTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl shadow-lg transition-all text-xs flex items-center justify-center gap-2"
              >
                <span>Proceed to Delivery Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
