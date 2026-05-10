import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

const getSavedCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem('ecomartCart') || '[]');
    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    localStorage.removeItem('ecomartCart');
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(getSavedCart);

  const persist = (items) => {
    setCart(items);
    localStorage.setItem('ecomartCart', JSON.stringify(items));
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.product === product._id);
    const next = existing
      ? cart.map((item) =>
          item.product === product._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [
          ...cart,
          {
            product: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
          }
        ];
    persist(next);
  };

  const removeFromCart = (id) => persist(cart.filter((item) => item.product !== id));
  const clearCart = () => persist([]);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(
    () => ({ cart, addToCart, removeFromCart, clearCart, total }),
    [cart, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
