"use client";

import React from 'react';
import { useCheckout } from '@/context/CheckoutContext';

const SuccessScreen: React.FC = () => {
  const { resetCheckout } = useCheckout();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-in zoom-in-95 duration-700">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Order Successful!</h1>
      <p className="text-lg text-gray-600 max-w-md mx-auto mb-10 leading-relaxed">
        Thank you for choosing <span className="text-green-600 font-bold">Ecoyaan</span>. 
        Your order has been placed successfully and will be delivered to you soon.
      </p>

      <div className="bg-gray-50 rounded-2xl p-6 mb-10 border border-gray-100 max-w-sm w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-500 text-sm">Order ID</span>
          <span className="font-mono font-bold text-gray-900">EC-938102</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">Estimated Delivery</span>
          <span className="font-bold text-gray-900">In 3-5 Business Days</span>
        </div>
      </div>

      <button
        onClick={resetCheckout}
        className="bg-green-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-green-700 transition-all transform hover:-translate-y-1 shadow-xl shadow-green-100"
      >
        Continue Shopping
      </button>
    </div>
  );
};

export default SuccessScreen;
