import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Product, CartItem, Order, Currency } from './types';
import { ProductGroup } from './utils/productGroups';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersTrackerModal } from './components/OrdersTrackerModal';
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { Footer } from './components/Footer';
import { db } from './firebase';
import { collection, doc, getDocs, setDoc, deleteDoc, updateDoc, writeBatch } from 'firebase/firestore/lite';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function App() {
  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(() => {
    return localStorage.getItem('velvet_age_verified') === 'true';
  });

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('velvet_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [];
  });

  const [currency, setCurrency] = useState<Currency>('KES');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('catalog');

  // Modal states
  const [selectedGroup, setSelectedGroup] = useState<ProductGroup | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState<boolean>(false);
  const [isOwnerStudioOpen, setIsOwnerStudioOpen] = useState<boolean>(false);

  const hasSyncedCatalogRef = useRef(false);

  const loadProducts = useCallback(async () => {
    try {
      const snapshot = await getDocs(collection(db, 'products'));
      const items: Product[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Product;
        if (data.image) {
          data.image = data.image.replace(/^\/public\/assets\//, '/assets/').replace(/^public\/assets\//, '/assets/');
        }
        items.push(data);
      });

      const CATALOG_SYNC_KEY = 'velvet_catalog_sync_2026_12_19';
      const existingIds = new Set(items.map((p) => p.id));
      const missingProducts = INITIAL_PRODUCTS.filter((p) => !existingIds.has(p.id));

      if (items.length === 0) {
        setProducts(INITIAL_PRODUCTS);
        if (!hasSyncedCatalogRef.current) {
          hasSyncedCatalogRef.current = true;
          const batch = writeBatch(db);
          INITIAL_PRODUCTS.forEach((p) => {
            batch.set(doc(db, 'products', p.id), p);
          });
          batch.commit()
            .then(() => localStorage.setItem(CATALOG_SYNC_KEY, 'true'))
            .catch((err) => console.error('Seeding error:', err));
        }
      } else {
        const initialById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
        const imagesToBackfill = items.filter((p) => {
          const seed = initialById.get(p.id);
          return !p.image?.trim() && Boolean(seed?.image?.trim());
        });

        const mergedItems = items.map((p) => {
          const seed = initialById.get(p.id);
          if (!p.image?.trim() && seed?.image?.trim()) {
            return { ...p, image: seed.image };
          }
          return p;
        });

        setProducts(mergedItems);

        const needsMissingSync =
          !hasSyncedCatalogRef.current &&
          missingProducts.length > 0 &&
          localStorage.getItem(CATALOG_SYNC_KEY) !== 'true';
        const needsImageSync = imagesToBackfill.length > 0;

        if (needsMissingSync || needsImageSync) {
          if (needsMissingSync) hasSyncedCatalogRef.current = true;
          const batch = writeBatch(db);
          if (needsMissingSync) {
            missingProducts.forEach((p) => {
              batch.set(doc(db, 'products', p.id), p);
            });
          }
          imagesToBackfill.forEach((p) => {
            const seed = initialById.get(p.id)!;
            batch.update(doc(db, 'products', p.id), { image: seed.image });
          });
          batch.commit()
            .then(() => {
              if (needsMissingSync) localStorage.setItem(CATALOG_SYNC_KEY, 'true');
            })
            .catch((err) => {
              console.error('Catalog sync error:', err);
              if (needsMissingSync) setProducts([...mergedItems, ...missingProducts]);
            });
        }
      }
    } catch (error) {
      console.warn('Could not refresh products from Firestore; showing cached catalog.', error);
    }
  }, []);

  const loadOrders = useCallback(async () => {
    try {
      const snapshot = await getDocs(collection(db, 'orders'));
      const items: Order[] = [];
      snapshot.forEach((docSnap) => {
        items.push(docSnap.data() as Order);
      });
      items.sort((a, b) => b.createdAt - a.createdAt);
      setOrders(items);
    } catch (error) {
      console.warn('Could not refresh orders from Firestore.', error);
    }
  }, []);

  // Initial load of products and orders over HTTPS REST
  useEffect(() => {
    loadProducts();
    loadOrders();
  }, [loadProducts, loadOrders]);

  // Refresh orders & products periodically while Order Tracker or Owner Studio is open
  useEffect(() => {
    if (!isOrdersOpen && !isOwnerStudioOpen) return;
    loadOrders();
    if (isOwnerStudioOpen) loadProducts();
    const timer = window.setInterval(() => {
      loadOrders();
    }, 15000);
    return () => window.clearInterval(timer);
  }, [isOrdersOpen, isOwnerStudioOpen, loadOrders, loadProducts]);

  useEffect(() => {
    localStorage.setItem('velvet_cart', JSON.stringify(cart));
  }, [cart]);

  const handleVerifyAge = () => {
    setIsAgeVerified(true);
    localStorage.setItem('velvet_age_verified', 'true');
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleAddProduct = async (newProduct: Product) => {
    try {
      await setDoc(doc(db, 'products', newProduct.id), newProduct);
      setProducts((prev) => {
        const idx = prev.findIndex((p) => p.id === newProduct.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = newProduct;
          return next;
        }
        return [newProduct, ...prev];
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `products/${newProduct.id}`);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      await deleteDoc(doc(db, 'products', productId));
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `products/${productId}`);
    }
  };

  const handlePlaceOrder = async (newOrder: Order) => {
    try {
      await setDoc(doc(db, 'orders', newOrder.id), newOrder);
      setOrders((prev) => [newOrder, ...prev.filter((o) => o.id !== newOrder.id)]);
      setCart([]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `orders/${newOrder.id}`);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      
      {!isAgeVerified && <AgeVerificationModal onVerified={handleVerifyAge} />}

      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        currency={currency}
        setCurrency={setCurrency}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1">
        {activeTab === 'catalog' && (
          <Hero
            onExplore={() => {
              const el = document.getElementById('catalog-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            onOpenOwnerStudio={() => setIsOwnerStudioOpen(true)}
          />
        )}

        <div id="catalog-section">
          <ProductCatalog
            products={products}
            currency={currency}
            onAddToCart={handleAddToCart}
            onSelectGroup={(group, variantId) => {
              setSelectedGroup(group);
              setSelectedVariantId(variantId ?? null);
            }}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeTab={activeTab}
          />
        </div>
      </main>

      <Footer onOpenOwnerStudio={() => setIsOwnerStudioOpen(true)} />

      {/* Modals & Drawers */}
      <ProductDetailModal
        group={selectedGroup}
        initialVariantId={selectedVariantId}
        onClose={() => {
          setSelectedGroup(null);
          setSelectedVariantId(null);
        }}
        onAddToCart={handleAddToCart}
        currency={currency}
      />

      <OwnerStudioModal
        isOpen={isOwnerStudioOpen}
        onClose={() => setIsOwnerStudioOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        currency={currency}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        currency={currency}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onPlaceOrder={handlePlaceOrder}
        currency={currency}
      />

      <OrdersTrackerModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
        currency={currency}
      />

    </div>
  );
}
