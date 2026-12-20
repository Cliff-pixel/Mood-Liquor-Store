import React, { useState } from 'react';
import { Product, Order, Currency } from '../types';
import { X, Plus, Trash2, Upload, CheckCircle, Lock, ShieldCheck, Wine } from 'lucide-react';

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
  { name: 'Glenfiddich 18', path: '/assets/aistudio/IMG-20261207-WA0025_a861cb2b.jpg' },
  { name: 'Glenlivet 15', path: '/assets/aistudio/IMG-20261207-WA0026_1340a747.jpg' },
  { name: 'Jack Daniel’s Honey', path: '/assets/aistudio/IMG-20261207-WA0021_5e5f6c6e.jpg' },
  { name: 'Jack Daniel’s Fire', path: '/assets/aistudio/IMG-20261207-WA0028_e32abd66.jpg' },
  { name: 'Jim Beam Bourbon', path: '/assets/aistudio/IMG-20261207-WA0024_6e4c67fc.jpg' },
  { name: 'John Barr', path: '/assets/aistudio/IMG-20261207-WA0036_1562dafd.jpg' },
  { name: "Grant's Reserve", path: '/assets/aistudio/IMG-20261207-WA0029_31f89ddd.jpg' },
  { name: 'Don Julio Range', path: '/assets/aistudio/IMG-20261207-WA0019_a0722f5c.jpg' },
  { name: 'Don Julio Añejo', path: '/assets/aistudio/IMG-20261207-WA0022_f1b352ce.jpg' },
  { name: 'Ketel One Vodka', path: '/assets/aistudio/IMG-20261207-WA0035_1fecd683.jpg' },
  { name: 'Smirnoff Vodka', path: '/assets/aistudio/IMG-20261207-WA0040_f79c6dc8.jpg' },
  { name: 'Tanqueray Rangpur', path: '/assets/aistudio/IMG-20261207-WA0018_2f03b037.jpg' },
  { name: 'Moët & Chandon Range', path: '/assets/aistudio/IMG-20261207-WA0013_0ae1d8ae.jpg' },
  { name: 'Belaire Rare Rosé', path: '/assets/aistudio/IMG-20261207-WA0032_b849b956.jpg' },
  { name: 'Belaire Luxe Rosé', path: '/assets/aistudio/IMG-20261207-WA0014_1677310b.jpg' },
  { name: "Hendrick's Gin", path: '/assets/aistudio/IMG-20261207-WA0007_c8ba4710.jpg' },
  { name: 'Jose Cuervo Gold 1L', path: '/assets/aistudio/Jose_Cuervo_Especial_Gold_Tequila_80_Proof__1L_27250622.jpeg' },
  { name: 'Gin MG', path: '/assets/aistudio/59dfcb1f-6c07-4e2e-9280-322889b04bfa_b5ed8738.jpeg' },
  { name: 'Jameson Black Barrel', path: '/assets/aistudio/6658e8bf-f519-4f67-979d-0703a021561a_29fe1a96.jpeg' },
  { name: "Jacob's Creek Merlot", path: '/assets/aistudio/Jacobs_Creek_Merlot_750ml_-_9311043401305_2bbad40a.jpeg' },
  { name: 'J&B Rare 1L', path: '/assets/aistudio/60d4025a-8af3-4ace-906b-accf70f3c01d_074a9d71.jpeg' },
  { name: 'Tullamore D.E.W.', path: '/assets/aistudio/537fdfc3-c6b6-4690-b042-eba72c0199da_a20d3abc.jpeg' },
  { name: 'Johnnie Walker Blue', path: '/assets/aistudio/48b8825c-5938-44fc-9fde-06274b4140a3_f8575f44.jpeg' },
  { name: 'Taittinger Brut', path: '/assets/aistudio/638948265911760739_27ea8c3c.jpg' },
  { name: 'St-Rémy VSOP', path: '/assets/aistudio/693835886347901224_98244754.jpg' },
  { name: 'Singleton 12', path: '/assets/aistudio/881720433330680339_691a6f0d.jpg' },
  { name: 'John Barr Black', path: '/assets/aistudio/1093741459521410561_e703724b.jpg' },
  { name: 'De Kuyper Grenadine', path: '/assets/aistudio/De_Kuyper_Grenadine_70cl_d43859c0.jpg' },
  { name: 'Rémy Martin 1738', path: '/assets/aistudio/Gopuff_com__Remy_Martin_1738_Accord_Royal_Cognac_1L__80_Proof__-_Delivered_In_As_Fast_As_15_Minutes_d4303c90.jpg' },
  { name: "Grant's Reserve 1L", path: '/assets/aistudio/Grant_s_Family_Reserve___The_Whisky_Exchange_fbb65785.jpg' },
  { name: 'Grey Goose Vodka', path: '/assets/aistudio/Grey_Goose__Vodka_a7ecf353.jpg' },
  { name: 'Imperial Blue', path: '/assets/aistudio/Impeeial_Blue_8297f2ce.jpg' },
  { name: 'KWV Cab Sauv', path: '/assets/aistudio/KWV_Classic_Collection_Cabernet_Sauvignon_2017___wine_co_bb58cfea.jpg' },
  { name: 'Southern Comfort', path: '/assets/aistudio/Original_70_Proof_Spirit_Whiskey___American_Whiskey_by_Southern_Comfort___750ml___Kentucky_1830b9a5.jpg' },
  { name: 'Tanqueray London Dry', path: '/assets/aistudio/Tanqueray_London_Dry_Gin_e9994ca9.jpg' },
  { name: 'Tia Maria', path: '/assets/aistudio/The_11_Best_Coffee_Liqueurs_to_Drink_in_2022_ca9c1383.jpg' },
  { name: 'VAT 69', path: '/assets/aistudio/Vat_69_Finest_Scotch_Whisky_63826ad2.jpg' },
  { name: 'Frontera Cab Sauv', path: '/assets/aistudio/VINO_FRONTERA_CABERNET_SAUVIGNON_750_ML_62221ca8.jpg' },
  { name: 'Frontera Chardonnay', path: '/assets/aistudio/VINO_FRONTERA_CHARDONNAY_750_ML_6cb4eebb.jpg' },
  { name: 'Glenmorangie 12', path: '/assets/aistudio/Glenmorangie_The_Original_12_Years_Old___Single_Malt_Whisky_67643ad0.jpg' },
  { name: 'Talisker 10', path: '/assets/aistudio/Talisker_10_Jahre___mit_Geschenkverpackung__98f414d0.jpg' },
  { name: "Sheridan's", path: '/assets/aistudio/___Sheridan_s_Coffee_Lik_r_33f75d0a.jpg' },
  { name: 'St-Rémy XO', path: '/assets/aistudio/435793701426186064_bdc265a5.jpg' },
  { name: 'Trumpeter Malbec', path: '/assets/aistudio/541206080241932452_dbb2a38b.jpg' },
  { name: 'Sprite', path: '/assets/aistudio/sprite__5de52887.jpg' },
  { name: 'Tall Horse White', path: '/assets/aistudio/Tail_Horse_white_wine_d32417a8.jpg' },
  { name: 'Tall Horse Red', path: '/assets/aistudio/Tail_Red_Horse_32458a45.jpg' },
  { name: 'Tanqueray No. Ten', path: '/assets/aistudio/Tanqueray_N__TEN__Exceptional_Ultra-Premium_Gin___Tanqueray_GB_eb26d32f.jpg' },
  { name: "Teacher's Highland", path: '/assets/aistudio/Teachers_Highland_Cream_1990s_-_Whisky-Online_Shop_30554649.jpg' },
  { name: 'Tequila Rose', path: '/assets/aistudio/Tequila_Rose_Strawberry_Cream_Liqueur_dc9855ee.jpg' },
  { name: 'Tommasi Valpolicella', path: '/assets/aistudio/2025_Tommasi_Valpolicella_fb275dea.jpg' },
  { name: 'Triple Ace Vodka', path: '/assets/aistudio/Triple_Ace_vodka_83fb1935.png' },
  { name: 'Franschhoek Red', path: '/assets/aistudio/GETREA_1_e2d12cb3.JPG' },
  { name: 'Franschhoek White', path: '/assets/aistudio/Franschhoek_Cellar_White_2fb3a899.jpg' },
  { name: 'Frontera Sauv Blanc', path: '/assets/aistudio/VINO_FRONTERA_SAUVIGNON_BLANC_750_ML_341ba033.jpg' },
  { name: 'Frontera Merlot', path: '/assets/aistudio/VINO_FRONTERA_MERLOT_750_ML_f1e61439.jpg' },
  { name: 'Frontera Sweet Red', path: '/assets/aistudio/Frontera_Sweet_Red_9828e4e6.jpg' },
  { name: 'Frontera Blush', path: '/assets/aistudio/Frontera_Blush_459f7ffa.jpg' },
  { name: 'Frontera Late Harvest', path: '/assets/aistudio/Frontera_Late_Harvest_cc13ff69.jpg' },
  { name: 'Gato Negro Cab Sauv', path: '/assets/aistudio/Gato_Negro_Wine_cf6b86dc.jpg' },
  { name: 'General Meakins', path: '/assets/aistudio/General_Meakins_60dc0817.jpg' },
  { name: "Gibson's Gin", path: '/assets/aistudio/Gibson_s_London_Dry_Gin_b5f54b89.jpg' },
  { name: "Gilbey's Gin", path: '/assets/aistudio/Gin_bbc5d559.jpg' },
  { name: 'Fernet-Branca', path: '/assets/aistudio/fernet_branca_66e2aae8.jpg' },
  { name: 'Glenfiddich 12', path: '/assets/aistudio/Glenfiddich_12_Year_Old_Scotch_Whisky_01d39408.jpg' },
  { name: 'Glenfiddich 21', path: '/assets/aistudio/______Glenfiddich_Reserva_21_Years_Old_204de027.jpg' },
  { name: 'V&A Imperial Cream', path: '/assets/aistudio/V_A_Imperial_Cream_7ab36221.jpg' },
  { name: 'Frontera Shiraz', path: '/assets/aistudio/Frontera_Shiraz_69a9f27d.jpg' },
  { name: 'Glenlivet 12', path: '/assets/aistudio/The_Glenlivet_12_d705478a.jpg' },
  { name: 'Glenlivet 18', path: '/assets/aistudio/Glenlivet_18_Year_Old_Batch_Reserve_Scotch_Whisky___The_Whisky_Exchange_f1206f7d.jpg' },
  { name: "Glenlivet Founder's", path: '/assets/aistudio/Glenlivet_Founder_s_Reserve_Scotch_Whisky___The_Whisky_Exchange_c9d4391c.jpg' },
  { name: "Gordon's Gin", path: '/assets/aistudio/Gordon_Dry_Gin_af5c5579.jpg' },
  { name: "The Guv'nor Red", path: '/assets/aistudio/The_Guv_nor_Red_Wine_75cl_ea24f62c.jpg' },
  { name: 'Gran Mirador Red', path: '/assets/aistudio/Gran_Mirador_Wine_73020f31.jpg' },
  { name: 'Hampton Water Rosé', path: '/assets/aistudio/Hampton_Wine_e842d59b.jpg' },
  { name: 'Torrero Liqueur', path: '/assets/aistudio/torero_Spirit_0a59b821.jpg' },
  { name: 'Trumpeter Merlot', path: '/assets/aistudio/Trumpeter_d49f2865.jpg' },
  { name: 'Hennessy VS', path: '/assets/aistudio/Hennessy_VS_Cognac_1__f2a1d11d.jpg' },
  { name: 'Hennessy VSOP', path: '/assets/aistudio/Hennessy_VSOP_Privil_ge_Cognac_in_2022___Hennessy__600c88b5.jpg' },
  { name: 'Hennessy XO', path: '/assets/aistudio/Hennessy_XO_Cognac_656addef.jpg' },
  { name: "Hunter's Choice", path: '/assets/aistudio/Hunter_s_Choice_Blended_Whisky_0802608a.jpg' },
  { name: "Jack Daniel's No. 7", path: '/assets/aistudio/Jack_Daniel_s__Old_No_7__91002502.jpg' },
  { name: 'Jägermeister', path: '/assets/aistudio/J_germeister_49afb184.jpg' },
  { name: 'Jameson Irish', path: '/assets/aistudio/Jameson_-_Whiskey_Irland_s__750_ml_-_Sabor_e_Tradi__o_em_Cada_Gole__f8e33683.jpg' },
  { name: 'John Barr Red', path: '/assets/aistudio/John_Barr_Red_Blended_Scotch_60e7d659.jpg' },
  { name: 'JW Double Black', path: '/assets/aistudio/Johnnie_Walker_Double_Black_11860241.jpg' },
  { name: 'JW Black Label', path: '/assets/aistudio/Johnnie_Walker_Black_Label_Blended_Scotch_Whisky__1a9895d9.jpg' },
  { name: 'JW Gold Reserve', path: '/assets/aistudio/Johnnie_Walker_Gold_Label_Reserve___The_Whisky_Exchange_5bdb39ab.jpg' },
  { name: 'JW Red Label', path: '/assets/aistudio/Johnnie_Walker____Red_Label__4890d727.jpg' },
  { name: 'Jose Cuervo Silver', path: '/assets/aistudio/Jose_Cuervo_Especial_Silver_70cl_2a50b5aa.jpg' },
  { name: 'Kane Extra', path: '/assets/aistudio/Kane_Extra_22976e84.jpg' },
  { name: 'Kenya Cane', path: '/assets/aistudio/Kenya_Cane_6f1d2038.jpg' },
  { name: 'Kenya King', path: '/assets/aistudio/Kenya_King_a3522a97.jpg' },
  { name: 'Ketel One Citroen', path: '/assets/aistudio/Ketel_One_Citroen_Flavored_Vodka__750_mL_27c1ffde.jpg' },
  { name: 'Richot Brandy', path: '/assets/aistudio/Richot_Brandy_06708c72.jpg' },
  { name: 'Robertson Shiraz', path: '/assets/aistudio/Robertson_Winery_Shiraz_86660fe2.jpg' },
  { name: 'Rosso Nobile', path: '/assets/aistudio/Rose_Nobile_a5f2458d.jpg' },
  { name: 'Smirnoff Raspberry', path: '/assets/aistudio/Smirnoff_s_Raspberry_Crush_flavour_is_now__b341daaa.jpg' },
  { name: 'JW Island Green', path: '/assets/aistudio/Island_Green_Label_c96a325b.jpg' },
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
                  {imagePath?.trim() ? (
                    <img
                      src={imagePath.trim()}
                      alt="Preview"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain drop-shadow-xl"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 text-neutral-500">
                      <Wine className="w-10 h-10 text-amber-500/35" />
                      <span className="text-[11px] font-semibold uppercase tracking-widest">No image selected</span>
                    </div>
                  )}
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
                      <option value="Cognac">Cognac</option>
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
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">Price (KSh) *</label>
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
                      {p.image?.trim() ? (
                        <img src={p.image.trim()} alt={p.name} className="w-12 h-12 object-cover rounded-lg bg-neutral-900 shrink-0" />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                          <Wine className="w-5 h-5 text-amber-500/40" />
                        </div>
                      )}
                      <div>
                        <h4 className="text-xs font-bold text-white">{p.name}</h4>
                        <span className="text-[11px] text-amber-400 font-semibold">KSh {p.price.toLocaleString()} · {p.volume} · Stock: {p.stock}</span>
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
                        <span className="font-extrabold text-amber-400">KSh {o.totalAmount.toLocaleString()}</span>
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
