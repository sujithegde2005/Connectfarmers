'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ShieldCheck, CheckCircle2, CreditCard, MapPin, Truck, ArrowRight, ArrowLeft } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Address Form State
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY' | 'COD'>('RAZORPAY');
  const [createdOrder, setCreatedOrder] = useState<any>(null);

  useEffect(() => {
    fetchCart();
    fetchUserSession();
  }, []);

  const fetchUserSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setAddress((prev) => ({
          ...prev,
          fullName: data.user.fullName || '',
          phone: data.user.phone || '',
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    setSubmitting(true);
    try {
      // 1. Create Order API Call
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shippingAddress: address,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to place order');
        setSubmitting(false);
        return;
      }

      setCreatedOrder(data);

      if (paymentMethod === 'RAZORPAY') {
        // 2. Initiate Razorpay Order Verification
        const razorRes = await fetch('/api/payment/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: data.orderId }),
        });

        const razorData = await razorRes.json();
        if (razorData.success) {
          // Simulate Razorpay signature verification
          await fetch('/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: data.orderId,
              razorpayOrderId: razorData.razorpayOrderId,
              razorpayPaymentId: `pay_mock_${Date.now()}`,
              razorpaySignature: 'mock_signature_valid',
            }),
          });
        }
      }

      setStep(4); // Order Confirmed Step
    } catch (err) {
      alert('An error occurred during order checkout.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex items-center justify-center text-farm-600 font-medium">
          Loading checkout...
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Step Stepper Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between max-w-md mx-auto relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-farm-200 -z-0" />
            
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                  step >= s ? 'bg-farm-900 text-white shadow-md' : 'bg-farm-100 text-farm-500'
                }`}
              >
                {s === 4 && step === 4 ? <CheckCircle2 className="w-5 h-5 text-harvest-400" /> : s}
              </div>
            ))}
          </div>

          <div className="flex justify-between text-[11px] font-semibold text-farm-700 max-w-md mx-auto mt-2 px-1">
            <span>1. Address</span>
            <span>2. Summary</span>
            <span>3. Payment</span>
            <span>4. Confirmation</span>
          </div>
        </div>

        {/* Step 1: Address */}
        {step === 1 && (
          <div className="bg-white p-8 rounded-3xl border border-farm-100 shadow-farm-sm space-y-6">
            <h2 className="font-display font-bold text-xl text-farm-950 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-farm-700" /> Shipping Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-farm-900 uppercase">Full Name</label>
                <input
                  type="text"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-farm-900 uppercase">Phone Number</label>
                <input
                  type="text"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-farm-900 uppercase">Street Address / House No.</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  placeholder="102 Green Valley Estate, Abbey Falls Road"
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-farm-900 uppercase">City / District</label>
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="Madikeri / Bengaluru"
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-farm-900 uppercase">State</label>
                <select
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                >
                  <option value="Karnataka">Karnataka</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Maharashtra">Maharashtra</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-farm-900 uppercase">Pincode</label>
                <input
                  type="text"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  placeholder="571201"
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl px-4 py-2.5 text-sm text-farm-900 focus:ring-2 focus:ring-farm-600"
                  required
                />
              </div>
            </div>

            <button
              onClick={() => {
                if (!address.fullName || !address.street || !address.city || !address.pincode) {
                  alert('Please complete all shipping address fields.');
                  return;
                }
                setStep(2);
              }}
              className="w-full py-4 bg-farm-900 hover:bg-farm-950 text-white font-bold rounded-full text-sm flex items-center justify-center gap-2"
            >
              <span>Continue to Summary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Order Summary */}
        {step === 2 && (
          <div className="bg-white p-8 rounded-3xl border border-farm-100 shadow-farm-sm space-y-6">
            <h2 className="font-display font-bold text-xl text-farm-950 flex items-center gap-2">
              <Truck className="w-5 h-5 text-farm-700" /> Order Summary
            </h2>

            <div className="space-y-3 divide-y divide-farm-100">
              {cart?.items?.map((item: any) => (
                <div key={item.id} className="pt-3 flex justify-between items-center text-sm">
                  <div>
                    <h4 className="font-semibold text-farm-950">{item.productName}</h4>
                    <p className="text-xs text-farm-500">{item.farmName} • Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-farm-950">{formatPrice(item.totalPrice)}</span>
                </div>
              ))}
            </div>

            <div className="bg-farm-50 p-4 rounded-2xl space-y-2 text-sm border border-farm-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(cart?.subtotal || 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">{cart?.shippingFee === 0 ? 'FREE' : formatPrice(cart?.shippingFee || 0)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-farm-950 pt-2 border-t border-farm-200">
                <span>Total Payable</span>
                <span>{formatPrice(cart?.total || 0)}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3.5 bg-farm-100 text-farm-800 font-semibold rounded-full text-xs"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3.5 bg-farm-900 text-white font-bold rounded-full text-sm flex items-center justify-center gap-2"
              >
                <span>Select Payment Method</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="bg-white p-8 rounded-3xl border border-farm-100 shadow-farm-sm space-y-6">
            <h2 className="font-display font-bold text-xl text-farm-950 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-farm-700" /> Select Payment Option
            </h2>

            <div className="space-y-3">
              <label
                onClick={() => setPaymentMethod('RAZORPAY')}
                className={`flex items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'RAZORPAY' ? 'bg-farm-50 border-farm-800 shadow-sm' : 'border-farm-200'
                }`}
              >
                <input type="radio" checked={paymentMethod === 'RAZORPAY'} readOnly className="w-4 h-4 text-farm-800" />
                <div>
                  <h4 className="font-bold text-sm text-farm-950">Razorpay Online Payment (UPI, GPay, Cards, NetBanking)</h4>
                  <p className="text-xs text-farm-500">Fast, secure 100% encrypted payment abstraction.</p>
                </div>
              </label>

              <label
                onClick={() => setPaymentMethod('COD')}
                className={`flex items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${
                  paymentMethod === 'COD' ? 'bg-farm-50 border-farm-800 shadow-sm' : 'border-farm-200'
                }`}
              >
                <input type="radio" checked={paymentMethod === 'COD'} readOnly className="w-4 h-4 text-farm-800" />
                <div>
                  <h4 className="font-bold text-sm text-farm-950">Cash on Delivery (COD)</h4>
                  <p className="text-xs text-farm-500">Pay cash directly upon receiving your farm package.</p>
                </div>
              </label>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={submitting}
              className="w-full py-4 bg-harvest-500 hover:bg-harvest-600 text-farm-950 font-bold rounded-full text-base shadow-md transition-all flex items-center justify-center gap-2"
            >
              {submitting ? 'Processing Order...' : `Pay & Confirm Order (${formatPrice(cart?.total || 0)})`}
            </button>
          </div>
        )}

        {/* Step 4: Order Confirmation */}
        {step === 4 && createdOrder && (
          <div className="bg-white p-12 rounded-3xl border border-farm-100 shadow-farm-md text-center space-y-6 max-w-lg mx-auto">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                Order Confirmed
              </span>
              <h2 className="font-display font-bold text-2xl text-farm-950">
                Thank You for Supporting Local Farmers!
              </h2>
              <p className="text-xs text-farm-600">
                Your order number is <strong className="text-farm-950 font-mono">{createdOrder.orderNumber}</strong>.
              </p>
            </div>

            <div className="bg-farm-50 p-4 rounded-2xl text-xs text-farm-700 text-left space-y-1 border border-farm-100">
              <p><strong>Deliver to:</strong> {address.fullName}, {address.city}, {address.state}</p>
              <p><strong>Payment Status:</strong> {paymentMethod === 'RAZORPAY' ? 'Paid via Razorpay' : 'Cash on Delivery'}</p>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => router.push('/orders')}
                className="flex-1 py-3 bg-farm-900 text-white rounded-full font-bold text-xs"
              >
                Track Your Orders
              </button>
              <button
                onClick={() => router.push('/products')}
                className="flex-1 py-3 bg-farm-100 text-farm-900 rounded-full font-semibold text-xs"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
