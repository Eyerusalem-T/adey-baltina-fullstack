'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '@/lib/api';
import { useAuth } from './AuthContext';

type CartItem = {
  productId: string;
  quantity: number;
  product: { id: string; name: string; price: string; images: string[]; stock: number; slug: string };
};

type CartCtx = {
  items: CartItem[];
  total: number;
  itemCount: number;
  loading: boolean;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  refresh: () => Promise<void>;
};

const CartContext = createContext<CartCtx>({
  items: [],
  total: 0,
  itemCount: 0,
  loading: false,
  addItem: async () => {},
  updateQuantity: async () => {},
  removeItem: async () => {},
  refresh: async () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Cart total is always recomputed by the backend, never trusted from
  // client-side arithmetic — this keeps price and stock authoritative.
  const applyCart = (cart: { items: CartItem[]; total: number; itemCount: number }) => {
    setItems(cart.items);
    setTotal(cart.total);
    setItemCount(cart.itemCount);
  };

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      setTotal(0);
      setItemCount(0);
      return;
    }
    setLoading(true);
    try {
      const cart = await api.get('/cart');
      applyCart(cart);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItem = async (productId: string, quantity = 1) => {
    const cart = await api.post('/cart/items', { productId, quantity });
    applyCart(cart);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    const cart = await api.patch(`/cart/items/${productId}`, { quantity });
    applyCart(cart);
  };

  const removeItem = async (productId: string) => {
    const cart = await api.delete(`/cart/items/${productId}`);
    applyCart(cart);
  };

  return (
    <CartContext.Provider value={{ items, total, itemCount, loading, addItem, updateQuantity, removeItem, refresh }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
