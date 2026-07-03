"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const products = [
  { id: 1, name: "Product 1", price: 29.99 },
  { id: 2, name: "Product 2", price: 49.99 },
  { id: 3, name: "Product 3", price: 19.99 },
  { id: 4, name: "Product 4", price: 39.99 },
  { id: 5, name: "Product 5", price: 59.99 },
  { id: 6, name: "Product 6", price: 24.99 },
];

export default function Checkout() {
  const params = useParams();
  const product = products.find((p) => p.id === parseInt(params.id as string));
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  if (!product) {
    return (
      <div className="flex-1 px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-zinc-600 dark:text-zinc-400">Product not found</p>
          <Link href="/listing" className="text-zinc-900 dark:text-zinc-50 hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  return (
    <div className="flex-1 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href={`/detail/${product.id}`}
          className="inline-block mb-6 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
        >
          ← Back to Product
        </Link>
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-8 bg-white dark:bg-zinc-950">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
            Checkout
          </h1>
          
          <div className="mb-8 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
              {product.name}
            </h2>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              ${product.price}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Card Number
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50"
                placeholder="1234 5678 9012 3456"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50"
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50"
                  placeholder="123"
                />
              </div>
            </div>
          </div>

          {isComplete ? (
            <div className="text-center py-8">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">
                Order Complete!
              </p>
              <Link
                href="/listing"
                className="inline-block px-6 py-3 bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900 rounded-lg font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full px-6 py-3 bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900 rounded-lg font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? "Processing..." : `Pay $${product.price}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
