'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, ShieldCheck, MapPin } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const [cartData, setCartData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      setCartData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      await fetch(`/api/cart?itemId=${itemId}`, { method: 'DELETE' });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex items-center justify-center text-farm-600 font-medium">
          Loading your shopping cart...
        </div>
        <Footer />
      </div>
    );
  }

  const items = cartData?.items || [];
  const subtotal = cartData?.subtotal || 0;
  const shippingFee = cartData?.shippingFee || 0;
  const total = cartData?.total || 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        <h1 className="font-display font-bold text-3xl text-farm-950 mb-8 flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-farm-700" />
          Shopping Cart ({items.length} Items)
        </h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-farm-100 shadow-farm-sm space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-farm-50 text-farm-400 mx-auto flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display font-bold text-xl text-farm-950">Your Cart is Currently Empty</h2>
            <p className="text-xs text-farm-600">Discover fresh organic produce directly from local Indian farmers.</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-farm-800 text-white rounded-full font-bold text-xs shadow-md"
            >
              Explore Products Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Items List */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item: any) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-3xl border border-farm-100 shadow-farm-sm flex flex-col sm:flex-row items-center gap-5"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-farm-100"
                  />

                  <div className="flex-1 space-y-1 text-center sm:text-left">
                    <span className="text-[11px] font-semibold text-farm-600 flex items-center justify-center sm:justify-start gap-1">
                      <MapPin className="w-3 h-3 text-farm-500" />
                      {item.farmName}
                    </span>
                    <h3 className="font-display font-bold text-base text-farm-950">
                      {item.productName}
                    </h3>
                    <p className="text-xs text-farm-500 font-medium">
                      Pack Unit: {item.unit} | Qty: {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="font-display font-bold text-lg text-farm-950">
                        {formatPrice(item.totalPrice)}
                      </span>
                      <p className="text-[10px] text-farm-400">({formatPrice(item.unitPrice)} / unit)</p>
                    </div>

                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-6">
                <h3 className="font-display font-bold text-lg text-farm-950 border-b border-farm-100 pb-3">
                  Order Summary
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-farm-700">
                    <span>Subtotal</span>
                    <span className="font-semibold text-farm-950">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-farm-700">
                    <span>Shipping Fee</span>
                    <span className="font-semibold text-farm-950">
                      {shippingFee === 0 ? <strong className="text-emerald-700 font-semibold">FREE</strong> : formatPrice(shippingFee)}
                    </span>
                  </div>
                  {shippingFee > 0 && (
                    <p className="text-[11px] text-farm-500 bg-harvest-50 p-2 rounded-xl border border-harvest-200">
                      Add {formatPrice(1000 - subtotal)} more to qualify for FREE direct farm delivery!
                    </p>
                  )}
                  <div className="pt-3 border-t border-farm-100 flex justify-between font-display font-bold text-lg text-farm-950">
                    <span>Total Amount</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-4 bg-harvest-500 hover:bg-harvest-600 text-farm-950 font-bold rounded-full text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center gap-2 justify-center text-[11px] text-farm-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Direct Producer Payment & Razorpay Encrypted</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
