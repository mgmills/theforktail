"use client";

import { Product } from "@/lib/sheets";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition-shadow p-5 flex flex-col gap-3">
      <div className="bg-teal-50 rounded-lg h-40 flex items-center justify-center text-teal-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm8-3l-3 3m0 0l-3 3m3-3l3 3m-3-3l-3-3" />
        </svg>
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 text-lg leading-tight">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{product.size}</p>
        {product.description && (
          <p className="text-sm text-gray-600 mt-2 line-clamp-3">{product.description}</p>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto pt-2 border-t">
        <span className="text-xl font-bold text-teal-700">${product.price.toFixed(2)}</span>
        {product.stock ? (
          <button
            onClick={() => onAddToCart(product)}
            className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Add to cart
          </button>
        ) : (
          <span className="text-sm text-gray-400 italic">Out of stock</span>
        )}
      </div>
    </div>
  );
}
