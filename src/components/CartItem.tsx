"use client";

import React from 'react';
import Image from 'next/image';
import { CartItem as CartItemType } from '@/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  return (
    <div className="flex items-center py-6 border-b border-gray-100 last:border-0">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
        <img
          src={item.image}
          alt={item.product_name}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium text-gray-900">
            <h3 className="hover:text-green-600 cursor-pointer transition-colors line-clamp-1">{item.product_name}</h3>
            <p className="ml-4">₹{item.product_price}</p>
          </div>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <p className="text-gray-500">Qty {item.quantity}</p>
          <div className="flex">
            <button type="button" className="font-medium text-green-600 hover:text-green-500 transition-colors">
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
