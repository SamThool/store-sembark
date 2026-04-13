import { createContext, useState, useEffect, useContext } from 'react';
import type { ReactNode } from 'react';
import { z } from 'zod';
import type { Product } from '../data/products';

export const CartItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().positive(),
  thumbnail: z.string().url(),
  category: z.string(),
  quantity: z.number().int().positive(),
});

export type CartItem = z.infer<typeof CartItemSchema>;

interface CartContextType {
  cartItems: CartItem[];
  cartTotal: number;
  itemCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (id: string) => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('cartItems');
      if (stored) {
        const parsed = JSON.parse(stored);
        return z.array(CartItemSchema).parse(parsed);
      }
    } catch (e) {
      console.error("Local storage cart retrieval failed or was malformed:", e);
    }
    return [];
  });

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product, quantity: number = 1) => {
    const payload = {
      id: product.id,
      name: product.name,
      price: product.price,
      thumbnail: product.thumbnail,
      category: product.category,
      quantity,
    };

    try {
      const validatedItem = CartItemSchema.parse(payload);

      setCartItems((prevItems) => {
        const existingMatcher = prevItems.find((p) => p.id === validatedItem.id);
        if (existingMatcher) {
          return prevItems.map((item) =>
            item.id === validatedItem.id
              ? { ...item, quantity: item.quantity + validatedItem.quantity }
              : item
          );
        }
        return [...prevItems, validatedItem];
      });
    } catch (err) {
      console.error("Attempt to add invalid product to cart was blocked by Zod Validator", err);
    }
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cartItems, cartTotal, itemCount, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
