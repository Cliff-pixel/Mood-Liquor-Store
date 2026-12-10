import React from 'react';
import { Order, Currency } from '../types';
import { X, ClipboardList, CheckCircle2, Clock, Truck, Package, ShieldCheck } from 'lucide-react';

interface OrdersTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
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

export const OrdersTrackerModal: React.FC<OrdersTrackerModalProps> = ({
  isOpen,
  onClose,
  orders,
  currency,
}) => {
  if (!isOpen) return null;

  const symbol = currencySymbols[currency];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">Your Orders & Delivery Tracker</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <Package className="w-12 h-12 text-neutral-600 mx-auto" />
              <h3 className="text-base font-bold text-white">No active orders</h3>
              <p className="text-xs text-neutral-400">Place an order from our catalog to track express delivery in real-time.</p>
            </div>
          ) : (
            orders.map((o) => (
              <div key={o.id} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4 shadow-lg">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                  <div>
                    <span className="text-xs font-bold text-amber-400">Order #{o.id.slice(-6)}</span>
                    <span className="text-xs text-neutral-400 ml-3">{new Date(o.createdAt).toLocaleString()}</span>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    o.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' :
                    o.status === 'Out for Delivery' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' :
                    'bg-neutral-800 text-neutral-300'
                  }`}>
                    {o.status}
                  </span>
                </div>

                {/* Items preview */}
                <div className="space-y-2">
                  {o.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-neutral-300">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center font-bold text-amber-400 text-[11px]">
                          {item.quantity}x
                        </span>
                        <span>{item.product.name} ({item.product.volume})</span>
                      </div>
                      <span className="text-neutral-400">${item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Delivery details */}
                <div className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs text-neutral-400 space-y-1">
                  <div><strong className="text-neutral-300">Deliver to:</strong> {o.customerName} ({o.phone}) – {o.address}</div>
                  <div><strong className="text-neutral-300">Payment:</strong> {o.paymentMethod}</div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Estimated Delivery: <strong className="text-white">35–45 mins</strong></span>
                  <span className="font-extrabold text-amber-400 text-sm">Total: ${o.totalAmount}</span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
