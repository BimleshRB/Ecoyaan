"use client";

import React from 'react';
import { useCheckout } from '@/context/CheckoutContext';

const steps = [
  { id: 'cart', name: 'Order Summary' },
  { id: 'shipping', name: 'Shipping' },
  { id: 'payment', name: 'Payment' }
];

const StepIndicator: React.FC = () => {
  const { step } = useCheckout();
  const currentStepIndex = steps.findIndex((s) => s.id === step);

  if (step === 'success') return null;

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between max-w-2xl mx-auto px-4">
        {steps.map((s, idx) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                  idx <= currentStepIndex
                    ? 'bg-green-600 text-white shadow-lg shadow-green-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {idx < currentStepIndex ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  idx + 1
                )}
              </div>
              <span className={`absolute -bottom-7 text-xs font-medium whitespace-nowrap transition-colors ${
                idx <= currentStepIndex ? 'text-green-600' : 'text-gray-400'
              }`}>
                {s.name}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex-1 h-0.5 bg-gray-200 mx-4 transition-all duration-300 overflow-hidden">
                <div
                  className={`h-full bg-green-600 transition-all duration-500`}
                  style={{ width: idx < currentStepIndex ? '100%' : '0%' }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;
