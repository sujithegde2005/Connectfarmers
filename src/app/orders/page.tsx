'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ShoppingBag, MapPin, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex items-center justify-center text-farm-600 font-medium">
          Loading order history...
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <h1 className="font-display font-bold text-3xl text-farm-950 mb-8 flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-farm-700" />
          Your Order History
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-farm-100 shadow-farm-sm space-y-4">
            <h3 className="font-display font-bold text-xl text-farm-950">No Past Orders Found</h3>
            <p className="text-xs text-farm-600">You have not placed any farm orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((o) => (
              <div key={o.id} className="bg-white rounded-3xl p-6 border border-farm-100 shadow-farm-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-farm-100 pb-4 gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-base text-farm-950">{o.orderNumber}</span>
                      <span className="bg-farm-100 text-farm-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                        {o.status}
                      </span>
                    </div>
                    <p className="text-xs text-farm-500 mt-0.5">Placed on {formatDate(o.createdAt)}</p>
                  </div>

                  <div className="text-right">
                    <span className="font-display font-bold text-lg text-farm-950">{formatPrice(o.totalAmount)}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {o.items?.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between text-xs text-farm-800">
                      <div>
                        <span className="font-bold text-farm-950">{item.product?.name}</span>
                        <span className="text-farm-500 ml-2">x {item.quantity}</span>
                      </div>
                      <span className="font-semibold">{formatPrice(item.totalPrice)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-farm-100 text-xs text-farm-600 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-farm-500 shrink-0" />
                  <span>Deliver to: {o.shippingAddress?.fullName}, {o.shippingAddress?.city}, {o.shippingAddress?.state} - {o.shippingAddress?.pincode}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
