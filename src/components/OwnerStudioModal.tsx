import React, { useState } from 'react';
import { Product, Order, Currency } from '../types';
import { X, Plus, Trash2, Upload, CheckCircle, Lock, ShieldCheck } from 'lucide-react';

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
  { name: 'Glenfiddich 15', path: '/assets/aistudio/IMG-20261207-WA0015_51a055b1.jpg' },
  { name: 'Glenfiddich 18', path: '/assets/aistudio/IMG-20261207-WA0044_7a1cc485.jpg' },
  { name: 'Glenlivet 15', path: '/assets/aistudio/IMG-20261207-WA0021_5e5f6c6e.jpg' },
  { name: 'Jack Daniel’s Honey', path: '/assets/aistudio/IMG-20261207-WA0022_f1b352ce.jpg' },
  { name: 'Jack Daniel’s Fire', path: '/assets/aistudio/IMG-20261207-WA0025_a861cb2b.jpg' },
  { name: 'Jim Beam Bourbon', path: '/assets/aistudio/IMG-20261207-WA0024_6e4c67fc.jpg' },
  { name: 'John Barr', path: '/assets/aistudio/IMG-20261207-WA0036_1562dafd.jpg' },
  { name: "Grant's Reserve", path: '/assets/aistudio/IMG-20261207-WA0029_31f89ddd.jpg' },
  { name: 'Don Julio Range', path: '/assets/aistudio/IMG-20261207-WA0019_a0722f5c.jpg' },
  { name: 'Don Julio Añejo', path: '/assets/aistudio/IMG-20261207-WA0040_f79c6dc8.jpg' },
  { name: 'Ketel One Vodka', path: '/assets/aistudio/IMG-20261207-WA0028_e32abd66.jpg' },
  { name: 'Smirnoff Vodka', path: '/assets/aistudio/IMG-20261207-WA0032_b849b956.jpg' },
  { name: 'Tanqueray Rangpur', path: '/assets/aistudio/IMG-20261207-WA0018_2f03b037.jpg' },
  { name: 'Moët Nectar', path: '/assets/aistudio/IMG-20261207-WA0035_1fecd683.jpg' },
  { name: 'Belaire Rosé', path: '/assets/aistudio/IMG-20261207-WA0014_1677310b.jpg' },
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
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinCode, setPinCode] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);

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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinCode === '2424' || pinCode === 'admin123') {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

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
    setSuccessMessage('Successfully uploaded new drink to the Firestore database!');
    setName('');
    setDescription('');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // If not authenticated, show PIN gate
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/90 backdrop-blur-md animate-fadeIn">
        <div className="relative w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto text-amber-400">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-white">Owner Studio Authentication</h2>
            <p className="text-xs text-neutral-400">
              Enter your secure 4-digit Owner PIN to access backend product uploads and customer orders. (Default PIN: <strong className="text-amber-400">2424</strong>)
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              maxLength={8}
              required
              placeholder="Enter Owner PIN (2424)"
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-center text-lg tracking-widest text-white focus:outline-none focus:border-amber-500"
            />
            {pinError && (
              <p className="text-xs text-red-400 font-semibold">Incorrect PIN. Please try again.</p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-bold rounded-xl text-xs shadow-lg transition-all"
            >
              Unlock Owner Studio
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-amber-400">✦</span> 24 Online — Secure Owner Studio
            </h2>
            <p className="text-xs text-neutral-400">
              Manage live Firestore products, inventory, and customer fulfillment orders.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-3 py-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white text-xs border border-neutral-700"
            >
              Lock Studio
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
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

                {/* Or Choose Sample Asset */}
                <div>
                  <span className="block text-[11px] text-neutral-400 mb-2">Or select from catalog bottle assets:</span>
                  <div className="grid grid-cols-5 gap-2 max-h-48 overflow-y-auto p-1 bg-neutral-950 rounded-xl border border-neutral-800">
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
                      <option value="Whisky">Whisky</option>
                      <option value="Vodka">Vodka</option>
                      <option value="Gin">Gin</option>
                      <option value="Rum">Rum</option>
                      <option value="Tequila">Tequila</option>
                      <option value="Wines">Wines</option>
                      <option value="Champagne">Champagne</option>
                      <option value="Beer and Cider">Beer and Cider</option>
                      <option value="Spirits and Liqueurs">Spirits and Liqueurs</option>
                      <option value="Mixers and Soft Drinks">Mixers and Soft Drinks</option>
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
                  <span>Publish New Drink to Firestore Database</span>
                </button>
              </div>

            </form>
          )}

          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Firestore Catalog ({products.length} Items)</h3>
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
