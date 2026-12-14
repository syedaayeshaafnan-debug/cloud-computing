import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  FREE_DELIVERY_THRESHOLD,
  PRODUCTS,
  STANDARD_DELIVERY_FEE,
} from '../data/products';
import {
  CartItem,
  OrderConfirmation,
  PackSizeId,
  PageRoute,
  Product,
} from '../types/sipSpark';

const CART_STORAGE_KEY = 'sip_spark_cart_v1';
const PALETTE_STORAGE_KEY = 'sip_spark_palette_v1';

export type PaletteMode = 'blush-lavender-beige' | 'lavender-beige' | 'blush-grey';

interface StoreContextValue {
  route: PageRoute;
  navigate: (next: PageRoute) => void;
  paletteMode: PaletteMode;
  setPaletteMode: (mode: PaletteMode) => void;
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  amountToFreeDelivery: number;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  addToCart: (product: Product, packId: PackSizeId, quantity?: number) => void;
  updateQuantity: (key: string, nextQty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  lastOrder: OrderConfirmation | null;
  setLastOrder: (order: OrderConfirmation | null) => void;
  toastMessage: string | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function parseHashToRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home') return { page: 'home' };
  if (clean === 'shop') return { page: 'shop' };
  if (clean === 'story') return { page: 'story' };
  if (clean === 'wholesale') return { page: 'wholesale' };
  if (clean === 'contact') return { page: 'contact' };
  if (clean === 'checkout') return { page: 'checkout' };
  if (clean.startsWith('product/')) {
    const slug = clean.slice('product/'.length);
    const exists = PRODUCTS.some((p) => p.slug === slug);
    if (exists) return { page: 'product', slug };
  }
  return { page: 'home' };
}

function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop':
      return '#/shop';
    case 'story':
      return '#/story';
    case 'wholesale':
      return '#/wholesale';
    case 'contact':
      return '#/contact';
    case 'checkout':
      return '#/checkout';
    case 'product':
      return `#/product/${route.slug}`;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { page: 'home' }
  );

  const [paletteMode, setPaletteMode] = useState<PaletteMode>(() => {
    if (typeof window === 'undefined') return 'blush-lavender-beige';
    try {
      const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY);
      if (
        saved === 'blush-lavender-beige' ||
        saved === 'lavender-beige' ||
        saved === 'blush-grey'
      ) {
        return saved;
      }
      return 'blush-lavender-beige';
    } catch {
      return 'blush-lavender-beige';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', paletteMode);
    try {
      window.localStorage.setItem(PALETTE_STORAGE_KEY, paletteMode);
    } catch {
      // Ignore storage quota issues
    }
  }, [paletteMode]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = (next: PageRoute) => {
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
    }
    setIsBagOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const addToCart = (product: Product, packId: PackSizeId, quantity = 1) => {
    const pack = product.packOptions.find((o) => o.id === packId) || product.packOptions[0];
    const key = `${product.id}__${pack.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          format: product.format,
          packId: pack.id,
          packLabel: pack.label,
          unitPrice: pack.price,
          quantity,
          imageUrl: product.imageUrl,
          artworkVariant: product.artworkVariant,
        },
      ];
    });

    setToastMessage(`Added ${product.name} (${pack.label}) to bag`);
  };

  const updateQuantity = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item))
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  }, [subtotal]);

  const total = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        paletteMode,
        setPaletteMode,
        cart,
        cartCount,
        subtotal,
        deliveryFee,
        total,
        amountToFreeDelivery,
        isBagOpen,
        setIsBagOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        lastOrder,
        setLastOrder,
        toastMessage,
        dismissToast: () => setToastMessage(null),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
