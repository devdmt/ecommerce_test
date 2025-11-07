import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: Record<string, CartItem>; // key: product.id
}

type CartAction =
  | { type: 'ADD'; product: Product; quantity?: number }
  | { type: 'REMOVE'; productId: string }
  | { type: 'SET_QTY'; productId: string; quantity: number }
  | { type: 'CLEAR' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const current = state.items[action.product.id]?.quantity ?? 0;
      const nextQty = current + (action.quantity ?? 1);
      return {
        items: {
          ...state.items,
          [action.product.id]: { product: action.product, quantity: nextQty },
        },
      };
    }
    case 'REMOVE': {
      const next = { ...state.items };
      delete next[action.productId];
      return { items: next };
    }
    case 'SET_QTY': {
      if (action.quantity <= 0) {
        const next = { ...state.items };
        delete next[action.productId];
        return { items: next };
      }
      const existing = state.items[action.productId];
      if (!existing) return state;
      return {
        items: { ...state.items, [action.productId]: { ...existing, quantity: action.quantity } },
      };
    }
    case 'CLEAR':
      return { items: {} };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalCents: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: {} });

  const value = useMemo<CartContextValue>(() => {
    const items = Object.values(state.items);
    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalCents = items.reduce((sum, i) => sum + i.product.priceCents * i.quantity, 0);
    return {
      items,
      totalCount,
      subtotalCents,
      addToCart: (product, quantity) => dispatch({ type: 'ADD', product, quantity }),
      removeFromCart: (productId) => dispatch({ type: 'REMOVE', productId }),
      setQuantity: (productId, quantity) => dispatch({ type: 'SET_QTY', productId, quantity }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}


