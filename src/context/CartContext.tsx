"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  product_id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  image: string;
}

interface CartContextType {
  cartItems: CartItem[];
  shippingFee: number;
  discountApplied: number;
  subtotal: number;
  total: number;
  setInitialCart: (data: any) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [shippingFee, setShippingFee] = useState(0);
  const [discountApplied, setDiscountApplied] = useState(0);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product_price * item.quantity, 0);
  const total = subtotal + shippingFee - discountApplied;

  const setInitialCart = (data: any) => {
    if (data && data.cartItems) {
      setCartItems(data.cartItems);
      setShippingFee(data.shipping_fee || 0);
      setDiscountApplied(data.discount_applied || 0);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, shippingFee, discountApplied, subtotal, total, setInitialCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
