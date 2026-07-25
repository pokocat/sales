// 购物车和收藏徽章的全局状态管理
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CartBadgeContextType {
  favoriteCount: number;
  cartCount: number;
  addToFavorites: () => void;
  removeFromFavorites: () => void;
  addToCart: (quantity?: number) => void;
  removeFromCart: (quantity?: number) => void;
  getTotalBadgeCount: () => number;
}

const CartBadgeContext = createContext<CartBadgeContextType | undefined>(undefined);

export function CartBadgeProvider({ children }: { children: ReactNode }) {
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const addToFavorites = () => {
    setFavoriteCount(prev => prev + 1);
  };

  const removeFromFavorites = () => {
    setFavoriteCount(prev => Math.max(0, prev - 1));
  };

  const addToCart = (quantity: number = 1) => {
    setCartCount(prev => prev + quantity);
  };

  const removeFromCart = (quantity: number = 1) => {
    setCartCount(prev => Math.max(0, prev - quantity));
  };

  const getTotalBadgeCount = () => {
    return favoriteCount + cartCount;
  };

  return (
    <CartBadgeContext.Provider
      value={{
        favoriteCount,
        cartCount,
        addToFavorites,
        removeFromFavorites,
        addToCart,
        removeFromCart,
        getTotalBadgeCount,
      }}
    >
      {children}
    </CartBadgeContext.Provider>
  );
}

export function useCartBadge() {
  const context = useContext(CartBadgeContext);
  if (context === undefined) {
    throw new Error('useCartBadge must be used within a CartBadgeProvider');
  }
  return context;
}
