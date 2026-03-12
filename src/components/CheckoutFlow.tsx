"use client";

import React, { useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/context/CheckoutContext';
import CartItem from '@/components/CartItem';
import OrderSummary from '@/components/OrderSummary';
import ShippingForm from '@/components/ShippingForm';
import PaymentScreen from '@/components/PaymentScreen';
import SuccessScreen from '@/components/SuccessScreen';
import StepIndicator from '@/components/StepIndicator';

const CheckoutFlow: React.FC<{ initialCartData: any }> = ({ initialCartData }) => {
  const { cartItems, setInitialCart } = useCart();
  const { step } = useCheckout();

  useEffect(() => {
    setInitialCart(initialCartData);
  }, [initialCartData, setInitialCart]);

  if (step === 'success') {
    return <SuccessScreen />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-8">
        <StepIndicator />
        
        {step === 'cart' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-left-4 duration-500">
            <h2 className="text-2xl font-extrabold mb-6 text-gray-900">Your Shopping Cart</h2>
            <div className="divide-y divide-gray-50 min-h-[300px]">
              {cartItems.length > 0 ? (
                cartItems.map((item) => <CartItem key={item.product_id} item={item} />)
              ) : (
                <div className="flex items-center justify-center h-48 text-gray-400">
                  Cart is empty
                </div>
              )}
            </div>
          </div>
        )}

        {step === 'shipping' && <ShippingForm />}
        
        {step === 'payment' && <PaymentScreen />}
      </div>

      <div className="lg:col-span-4">
        <OrderSummary />
      </div>
    </div>
  );
};

export default CheckoutFlow;
