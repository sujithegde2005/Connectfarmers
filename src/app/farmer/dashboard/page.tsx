'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Sprout, Package, ShoppingBag, Plus, Edit, CheckCircle, Clock, AlertTriangle, Trash2, ArrowUpRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function FarmerDashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Product Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    categoryId: '',
    price: '',
    discountPrice: '',
    unit: '1kg',
    stockQuantity: '50',
    description: '',
    isOrganic: true,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [meRes, prodRes, ordRes, catRes] = await Promise.all([
        fetch('/api/auth/me').then((r) => r.json()),
        fetch('/api/products').then((r) => r.json()),
        fetch('/api/orders').then((r) => r.json()),
        fetch('/api/categories').then((r) => r.json()),
      ]);

      if (meRes.user) setUser(meRes.user);
      if (prodRes.products) setProducts(prodRes.products);
      if (ordRes.orders) setOrders(ordRes.orders);
      if (catRes.categories) setCategories(catRes.categories);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.error || 'Failed to add product listing');
        return;
      }

      setIsModalOpen(false);
      fetchDashboardData();
    } catch (err) {
      alert('Error creating product');
    }
  };

  const handleOrderStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex items-center justify-center text-farm-600 font-medium">
          Loading farmer dashboard...
        </div>
        <Footer />
      </div>
    );
  }

  const farmerProfile = user?.farmerProfile;
  const isApproved = farmerProfile?.status === 'APPROVED';

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header user={user} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-farm-600 uppercase tracking-wider">Farmer Portal</span>
            <h1 className="font-display font-bold text-3xl text-farm-950">
              {farmerProfile?.farmName || 'Farmer Dashboard'}
            </h1>
            <p className="text-xs text-farm-600">
              Managed by {user?.fullName} ({farmerProfile?.district}, {farmerProfile?.locationState})
            </p>
          </div>

          {isApproved && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-3 bg-farm-800 hover:bg-farm-900 text-white font-bold rounded-full text-xs flex items-center gap-2 shadow-md transition-all"
            >
              <Plus className="w-4 h-4" /> Add New Harvest Product
            </button>
          )}
        </div>

        {/* Approval Notice Banner */}
        {!isApproved && (
          <div className="bg-amber-50 border border-amber-200 p-5 rounded-3xl mb-8 flex items-start gap-4 text-amber-900">
            <Clock className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm">Farm Registration Status: Pending Approval</h4>
              <p className="text-xs text-amber-800 mt-0.5">
                Your farm registration has been submitted and is currently being reviewed by platform administrators. Once approved, you will be able to publish products to the marketplace.
              </p>
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Active Harvest Listings</span>
            <h3 className="font-display font-bold text-3xl text-farm-950">{products.length}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Incoming Customer Orders</span>
            <h3 className="font-display font-bold text-3xl text-farm-950">{orders.length}</h3>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-2">
            <span className="text-xs font-semibold text-farm-500 uppercase">Total Revenue</span>
            <h3 className="font-display font-bold text-3xl text-harvest-600">
              {formatPrice(orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0))}
            </h3>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-3xl p-6 border border-farm-100 shadow-farm-sm space-y-4 mb-12">
          <h2 className="font-display font-bold text-xl text-farm-950">Your Farm Product Listings</h2>

          {products.length === 0 ? (
            <div className="py-8 text-center text-xs text-farm-500">
              No products listed yet. Click "Add New Harvest Product" to list your first produce.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-farm-800">
                <thead className="bg-farm-50 text-farm-900 uppercase font-bold text-[10px] tracking-wider border-b border-farm-100">
                  <tr>
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-farm-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-farm-50/50">
                      <td className="py-3 px-4 font-semibold text-farm-950">{p.name}</td>
                      <td className="py-3 px-4">{p.category?.name || 'General'}</td>
                      <td className="py-3 px-4 font-bold">{formatPrice(p.price)} / {p.unit}</td>
                      <td className="py-3 px-4">{p.stockQuantity} units</td>
                      <td className="py-3 px-4">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl p-6 border border-farm-100 shadow-farm-sm space-y-4">
          <h2 className="font-display font-bold text-xl text-farm-950">Incoming Customer Orders</h2>

          {orders.length === 0 ? (
            <div className="py-8 text-center text-xs text-farm-500">
              No customer orders received yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-farm-800">
                <thead className="bg-farm-50 text-farm-900 uppercase font-bold text-[10px] tracking-wider border-b border-farm-100">
                  <tr>
                    <th className="py-3 px-4">Order #</th>
                    <th className="py-3 px-4">Address</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Order Status</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-farm-100">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-farm-50/50">
                      <td className="py-3 px-4 font-mono font-bold text-farm-950">{o.orderNumber}</td>
                      <td className="py-3 px-4">{o.shippingAddress?.city}, {o.shippingAddress?.state}</td>
                      <td className="py-3 px-4 font-bold">{formatPrice(o.totalAmount)}</td>
                      <td className="py-3 px-4">
                        <span className="bg-farm-100 text-farm-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                          {o.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={o.status}
                          onChange={(e) => handleOrderStatusUpdate(o.id, e.target.value)}
                          className="bg-farm-50 border border-farm-200 rounded-lg text-xs py-1 px-2 text-farm-900 font-semibold"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-farm-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full border border-farm-100 shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-xl text-farm-950">Add New Harvest Product</h3>
            
            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-farm-900 uppercase">Product Name</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="Organic Cardamom / Wild Honey"
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-2.5 text-sm"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-farm-900 uppercase">Category</label>
                <select
                  value={newProduct.categoryId}
                  onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })}
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-2.5 text-sm"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-farm-900 uppercase">Price (₹)</label>
                  <input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="450"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-2.5 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="font-bold text-farm-900 uppercase">Unit (e.g. 500g / 1kg)</label>
                  <input
                    type="text"
                    value={newProduct.unit}
                    onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                    placeholder="500g"
                    className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-2.5 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-farm-900 uppercase">Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  rows={2}
                  placeholder="Describe crop harvesting details..."
                  className="w-full mt-1 bg-farm-50 border border-farm-200 rounded-xl p-2.5 text-sm"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-farm-100 text-farm-800 rounded-full font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-farm-900 text-white rounded-full font-bold"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
