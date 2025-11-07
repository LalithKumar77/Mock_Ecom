import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCart } from '../utils/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const updateCartCount = async () => {
    try {
      const data = await getCart();
      const totalItems = data.items.reduce((sum, item) => sum + item.qty, 0);
      setCartCount(totalItems);
    } catch (error) {
      console.error('Failed to update cart count:', error);
      setCartCount(0);
    }
  };

  useEffect(() => {
    updateCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, updateCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
