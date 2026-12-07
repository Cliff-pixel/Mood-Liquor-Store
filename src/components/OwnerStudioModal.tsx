import React, { useState } from 'react';
import { Product, Order, Currency } from '../types';
import { X, Plus, Trash2, Edit3, Image as ImageIcon, Upload, CheckCircle, Clock, Truck, ShieldAlert } from 'lucide-react';

interface OwnerStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  currency: Currency;
}

const sampleAssets = [
  { name: 'Glenfiddich 15', path: '/public/assets/aistudio/IMG-20261207-WA0015_51a055b1.jpg' },
  { name: 'John Barr', path: '/public/assets/aistudio/IMG-20261207-WA0036_1562dafd.jpg' },
  { name: 'Glenfiddich 18', path: '/public/assets/aistudio/IMG-20261207-WA0044_7a1cc485.jpg' },
  { name: "Grant's Reserve", path: '/public/assets/aistudio/IMG-20261207-WA0029_31f89ddd.jpg' },
  { name: 'Black & White', path: '/public/assets/aistudio/IMG-20261207-WA0091_7a0e2d8a.jpg' },
  { name: 'Moët Assortment', path: '/public/assets/aistudio/IMG-20261207-WA0013_0ae1d8ae.jpg' },
  { name: 'Cognac Cellar', path: '/public/assets/aistudio/IMG-20261207-WA0030_03de36b8.jpg' },
  { name: '4th Street Wine', path: '/public/assets/aistudio/IMG-20261207-WA0020_78527e12.jpg' },
  { name: 'Don Julio Range', path: '/public/assets/aistudio/IMG-20261207-WA0019_a0722f5c.jpg' },
  { name: 'Four Cousins', path: '/public/assets/aistudio/IMG-20261207-WA0027_99f984ff.jpg' },
  { name: 'Tanqueray Rangpur', path: '/public/assets/aistudio/IMG-20261207-WA0018_2f03b037.jpg' },
  { name: 'Belaire Rosé', path: '/public/assets/aistudio/IMG-20261207-WA0014_1677310b.jpg' },
  { name: 'Don Julio 1942', path: '/public/assets/aistudio/IMG-20261207-WA0010_2c99538d.jpg' },
  { name: "Hendrick's Gin", path: '/public/assets/aistudio/IMG-20261207-WA0007_c8ba4710.jpg' },
];

export const OwnerStudioModal: React.FC<OwnerStudioModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onDeleteProduct,
  orders,
  onUpdateOrderStatus,
  currency,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'products' | 'orders'>('upload');

  // Form state for adding new drink
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Product['category']>('Whisky');
  const [price, setPrice] = useState('85');
  const [volume, setVolume] = useState('750ml');
  const [abv, setAbv] = useState('40%');
  const [description, setDescription] = useState('');
  const [tastingNotes, setTastingNotes] = useState('Smooth, Vanilla, Oak');
  const [stock, setStock] = useState('20');
  const [imagePath, setImagePath] = useState(sampleAssets[0].path);
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setImagePath(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;

    const newProduct: Product = {
      id: 'prod-' + Date.now(),
      name,
      category,
      price: parseFloat(price) || 50,
      volume,
      abv,
      image: imagePath,
      description: description || 'Exquisite bottled spirit curated for the discerning connoisseur.',
      tastingNotes: tastingNotes.split(',').map(n => n.trim()).filter(Boolean),
      stock: parseInt(stock) || 15,
      isFeatured: true,
      createdAt: Date.now(),
    };

    onAddProduct(newProduct);
    setSuccessMessage('Successfully uploaded new drink to the storefront!');
    setName('');
    setDescription('');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-amber-400">✦</span> Owner Upload & Management Studio
            </h2>
            <p className="text-xs text-neutral-400">
              Easily upload new drink photos, manage pricing, inventory, and fulfillment.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 pt-4 bg-neutral-950/30 border-b border-neutral-800">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'upload' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-neutral-400 hover:text-white bg-neutral-900'
            }`}
          >
            + Upload New Drink
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'products' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-neutral-400 hover:text-white bg-neutral-900'
            }`}
          >
            Manage Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'orders' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-neutral-400 hover:text-white bg-neutral-900'
            }`}
          >
            Client Orders ({orders.length})
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {successMessage && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          )}

          {activeTab === 'upload' && (
            <form onSubmit={handleCreateProduct} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Image Selector / Uploader */}
              <div className="lg:col-span-5 space-y-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Drink Bottle Image
                </label>

                {/* Preview Box */}
                <div className="relative aspect-[4/3] rounded-2xl bg-neutral-950 border border-neutral-800 overflow-hidden flex items-center justify-center p-4">
                  <img
                    src={imagePath}
                    alt="Preview"
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain drop-shadow-xl"
                  />
                </div>

                {/* Local File Upload Button */}
                <div>
                  <label className="w-full py-3 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer border border-neutral-700 transition-all">
                    <Upload className="w-4 h-4 text-amber-400" />
                    <span>Upload Image from Device</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                {/* Or Choose Sample WhatsApp Asset */}
                <div>
                  <span className="block text-[11px] text-neutral-400 mb-2">Or select from customer WhatsApp uploads:</span>
                  <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1 bg-neutral-950 rounded-xl border border-neutral-800">
                    {sampleAssets.map((asset, idx) => (
                      <div
                        key={idx}
                        onClick={() => setImagePath(asset.path)}
                        className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 ${
                          imagePath === asset.path ? 'border-amber-500 ring-2 ring-amber-500/30' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={asset.path} alt={asset.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Drink Details Form */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">Drink Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Macallan 12 Year Old"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">Category *</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="Whisky">Whisky & Scotch</option>
                      <option value="Champagne">Champagne & Sparkling</option>
                      <option value="Cognac">Cognac & Brandy</option>
                      <option value="Tequila">Tequila & Mezcal</option>
                      <option value="Gin">Gin</option>
                      <option value="Wine">Wine</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">Price ($) *</label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">Volume</label>
                    <input
                      type="text"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      placeholder="750ml"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">ABV %</label>
                    <input
                      type="text"
                      value={abv}
                      onChange={(e) => setAbv(e.target.value)}
                      placeholder="40%"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Tasting Notes (comma separated)</label>
                  <input
                    type="text"
                    value={tastingNotes}
                    onChange={(e) => setTastingNotes(e.target.value)}
                    placeholder="Honey, Oak, Vanilla, Dried Fruit"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Initial Stock Count</label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Rich flavor profile, maturation details, and tasting impressions..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl shadow-lg transition-all text-xs flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish New Drink to Storefront</span>
                </button>
              </div>

            </form>
          )}

          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Active Store Catalog ({products.length} Items)</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-lg bg-neutral-900" />
                      <div>
                        <h4 className="text-xs font-bold text-white">{p.name}</h4>
                        <span className="text-[11px] text-amber-400 font-semibold">${p.price} · {p.volume} · Stock: {p.stock}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onDeleteProduct(p.id)}
                      className="p-2 text-neutral-500 hover:text-red-400 transition-colors"
                      title="Remove product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">Customer Delivery Orders ({orders.length})</h3>
              {orders.length === 0 ? (
                <div className="text-center py-16 text-neutral-500 text-xs">No orders placed yet.</div>
              ) : (
                <div className="space-y-4">
                  {orders.map((o) => (
                    <div key={o.id} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-amber-400">Order #{o.id.slice(-6)}</span>
                          <span className="text-xs text-neutral-400 ml-2">({new Date(o.createdAt).toLocaleTimeString()})</span>
                        </div>
                        <select
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as any)}
                          className="bg-neutral-900 border border-neutral-800 text-xs text-amber-300 font-semibold rounded-lg px-2.5 py-1 focus:outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing & Sealing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>

                      <div className="text-xs text-neutral-300 space-y-1">
                        <div><strong className="text-neutral-400">Customer:</strong> {o.customerName} ({o.phone})</div>
                        <div><strong className="text-neutral-400">Delivery Address:</strong> {o.address}</div>
                        {o.notes && <div><strong className="text-neutral-400">Notes:</strong> {o.notes}</div>}
                      </div>

                      <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-xs">
                        <span className="text-neutral-400">{o.items.length} items · Pay via {o.paymentMethod}</span>
                        <span className="font-extrabold text-amber-400">${o.totalAmount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
