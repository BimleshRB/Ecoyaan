"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/context/CheckoutContext';
import CartItem from '@/components/CartItem';

const PaymentScreen: React.FC = () => {
  const { cartItems, total, shippingFee, subtotal, discountApplied } = useCart();
  const { address, setStep } = useCheckout();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-xl font-bold mb-6 text-gray-900 border-b border-gray-50 pb-4">Review Your Order</h2>
        
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Shipping Address</h3>
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <p className="font-bold text-gray-900">{address.fullName}</p>
            <p className="text-gray-600">{address.email}</p>
            <p className="text-gray-600">{address.phone}</p>
            <p className="text-gray-600 mt-2">
              {address.city}, {address.state} - {address.pinCode}
            </p>
            <button 
              onClick={() => setStep('shipping')}
              className="text-green-600 text-sm font-medium mt-3 hover:underline"
            >
              Change Address
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Order Items</h3>
          <div className="divide-y divide-gray-50 border-t border-gray-50">
            {cartItems.map((item) => (
              <CartItem key={item.product_id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center bg-green-50 rounded-2xl p-6 border border-green-100">
        <div>
          <p className="text-sm text-green-700">Total payable amount</p>
          <p className="text-2xl font-black text-green-900 font-mono">₹{total.toFixed(2)}</p>
        </div>
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`flex items-center space-x-2 bg-green-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-700 transition-all transform active:scale-[0.98] shadow-xl shadow-green-200 ${
            isProcessing ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isProcessing ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Pay Securely</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PaymentScreen;
