"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/context/CheckoutContext';

const OrderSummary: React.FC = () => {
  const { subtotal, shippingFee, total, discountApplied } = useCart();
  const { step, setStep } = useCheckout();

  return (
    <div className="bg-gray-50 rounded-2xl p-6 h-fit sticky top-24">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
      <div className="space-y-3 border-b border-gray-200 pb-4">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span className={shippingFee === 0 ? 'text-green-600 font-medium' : ''}>
            {shippingFee === 0 ? 'Free' : `₹${shippingFee.toFixed(2)}`}
          </span>
        </div>
        {discountApplied > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount</span>
            <span>-₹{discountApplied.toFixed(2)}</span>
          </div>
        )}
      </div>
      <div className="pt-4 mb-6">
        <div className="flex justify-between text-lg font-bold text-gray-900">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
      </div>

      {step === 'cart' && (
        <button
          onClick={() => setStep('shipping')}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-all transform active:scale-[0.98] shadow-lg shadow-green-200"
        >
          Proceed to Checkout
        </button>
      )}
    </div>
  );
};

export default OrderSummary;
