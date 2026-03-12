"use client";

import React, { createContext, useContext, useState } from 'react';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  pinCode: string;
  city: string;
  state: string;
}

type CheckoutStep = 'cart' | 'shipping' | 'payment' | 'success';

interface CheckoutContextType {
  step: CheckoutStep;
  address: ShippingAddress;
  setStep: (step: CheckoutStep) => void;
  updateAddress: (address: Partial<ShippingAddress>) => void;
  resetCheckout: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

const initialAddress: ShippingAddress = {
  fullName: '',
  email: '',
  phone: '',
  pinCode: '',
  city: '',
  state: '',
};

export const CheckoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [address, setAddress] = useState<ShippingAddress>(initialAddress);

  const updateAddress = (newFields: Partial<ShippingAddress>) => {
    setAddress((prev) => ({ ...prev, ...newFields }));
  };

  const resetCheckout = () => {
    setStep('cart');
    setAddress(initialAddress);
  };

  return (
    <CheckoutContext.Provider value={{ step, address, setStep, updateAddress, resetCheckout }}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
};
