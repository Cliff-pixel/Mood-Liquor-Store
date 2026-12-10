import React, { useState } from 'react';
import { CartItem, Order, Currency } from '../types';
import { X, Truck, ShieldCheck, MapPin, Phone, User, CreditCard, CheckCircle } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onPlaceOrder: (order: Order) => void;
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

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onPlaceOrder,
  currency,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'MobileMoney' | 'Card'>('MobileMoney');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const symbol = currencySymbols[currency];
  const rate = currencyRates[currency];

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const convertedSubtotal = Math.round(subtotal * rate);
  const deliveryFee = subtotal > 150 ? 0 : 10;
  const convertedDeliveryFee = Math.round(deliveryFee * rate);
  const totalAmount = convertedSubtotal + convertedDeliveryFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) return;

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      items: [...cart],
      totalAmount,
      customerName,
      phone,
      address,
      notes,
      paymentMethod,
      status: 'Pending',
      createdAt: Date.now(),
    };

    onPlaceOrder(newOrder);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-fadeIn">
        <div className="relative w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white">Order Confirmed!</h2>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Your order has been registered at 24 Online Liquor Store. Our delivery driver is dispatching your drinks now.
            </p>
          </div>

          <button
            onClick={() => {
              setIsSuccess(false);
              onClose();
            }}
            className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl text-xs shadow-lg transition-all"
          >
            Return to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">Express Delivery Checkout</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOrder} className="flex-1 overflow-y-auto p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-wider text-amber-400 font-bold">Recipient & Delivery Address</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Julian Vance"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Phone Number (M-Pesa / SMS) *</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="tel"
                    required
                    placeholder="+254 712 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">Delivery Address *</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-neutral-500" />
                <textarea
                  rows={2}
                  required
                  placeholder="Street address, apartment suite, building name, or landmark..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">Delivery Notes (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Ring doorbell upon arrival. Gate code #4820."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs uppercase tracking-wider text-amber-400 font-bold">Payment Method</h3>
            
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('MobileMoney')}
                className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all ${
                  paymentMethod === 'MobileMoney' ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500/30' : 'bg-neutral-950 border-neutral-800 text-neutral-400'
                }`}
              >
                <div className="font-bold text-white">M-Pesa / Mobile</div>
                <div className="text-[10px] text-amber-400 mt-1">Instant STK Push</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('COD')}
                className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all ${
                  paymentMethod === 'COD' ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500/30' : 'bg-neutral-950 border-neutral-800 text-neutral-400'
                }`}
              >
                <div className="font-bold text-white">Cash on Delivery</div>
                <div className="text-[10px] text-neutral-500 mt-1">Pay courier on arrival</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all ${
                  paymentMethod === 'Card' ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500/30' : 'bg-neutral-950 border-neutral-800 text-neutral-400'
                }`}
              >
                <div className="font-bold text-white">Credit Card</div>
                <div className="text-[10px] text-neutral-500 mt-1">Secure online gateway</div>
              </button>
            </div>

            {paymentMethod === 'MobileMoney' && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 space-y-1">
                <div className="font-bold">M-Pesa Payment Number: <span className="text-white font-mono text-sm">0141 436493</span></div>
                <div className="text-[11px] text-neutral-300">Send total amount to this number via M-Pesa, then click Confirm & Dispatch.</div>
              </div>
            )}
          </div>

          {/* Order Summary Box */}
          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2 text-xs">
            <div className="flex justify-between text-neutral-400">
              <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              <span className="text-white font-medium">{symbol}{convertedSubtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Express Delivery Fee</span>
              <span className="text-white font-medium">{deliveryFee === 0 ? 'FREE' : `${symbol}${convertedDeliveryFee.toLocaleString()}`}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-neutral-800">
              <span>Total to Pay</span>
              <span className="text-amber-400">{symbol}{totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-2xl shadow-xl transition-all text-xs flex items-center justify-center gap-2"
          >
            <span>Confirm & Dispatch Order · {symbol}{totalAmount.toLocaleString()}</span>
          </button>

        </form>

      </div>
    </div>
  );
};
