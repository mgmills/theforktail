"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/sheets";
import ProductCard from "@/components/ProductCard";
import Cart, { CartItem } from "@/components/Cart";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setError("Failed to load products.");
        }
      })
      .catch(() => setError("Failed to load products."))
      .finally(() => setLoading(false));
  }, []);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: product.id, name: product.name, size: product.size, price: product.price, quantity: 1 }];
    });
  }

  function updateQuantity(id: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
    }
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div>
      {/* Hero */}
      <div className="relative h-72 md:h-96 w-full overflow-hidden">
        <Image
          src="/images/be_furcatas.png"
          alt="Blue Eye Furcata"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-transparent flex items-center">
          <div className="px-8 md:px-16 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Stunning Blue Eye Furcatas
            </h2>
            <p className="text-teal-200 mt-3 text-lg">
              Responsibly bred freshwater fish, shipped with care or available for local pickup by appointment.
            </p>
            <Link
              href="/about"
              className="inline-block mt-5 bg-white text-teal-800 font-semibold px-5 py-2 rounded-lg hover:bg-teal-50 transition-colors text-sm"
            >
              Learn about us
            </Link>
          </div>
        </div>
      </div>

    <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Shop Fish</h2>
          <p className="text-gray-500 mt-1">
            Specializing in Blue Eye Furcatas and premium freshwater fish.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-5 animate-pulse h-72" />
            ))}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
            {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            No products available right now. Check back soon!
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </div>

      <div className="lg:w-80 xl:w-96">
        <div className="sticky top-6">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">Cart</h2>
            {cartCount > 0 && (
              <span className="bg-teal-700 text-white text-xs font-bold px-2 py-1 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <Cart
            items={cart}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onClear={() => setCart([])}
          />
        </div>
      </div>
    </div>
    </div>
  );
}
