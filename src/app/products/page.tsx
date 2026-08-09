'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/customer/ProductCard';
import { Search, Filter, SlidersHorizontal, RefreshCw, X } from 'lucide-react';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialOrganic = searchParams.get('organic') === 'true';

  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [isOrganic, setIsOrganic] = useState(initialOrganic);
  const [selectedState, setSelectedState] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [query, selectedCategory, isOrganic, selectedState, sortBy]);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (data.categories) setCategories(data.categories);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (selectedCategory) params.set('category', selectedCategory);
      if (isOrganic) params.set('organic', 'true');
      if (selectedState) params.set('state', selectedState);
      if (sortBy) params.set('sortBy', sortBy);

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      if (data.products) setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCategory('');
    setIsOrganic(false);
    setSelectedState('');
    setSortBy('newest');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-farm-950">
            Organic & Fresh Farm Products
          </h1>
          <p className="text-sm text-farm-600 mt-1">
            Directly sourced from verified Indian local farmers.
          </p>
        </div>

        {/* Filter Bar & Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Left Sidebar Filters */}
          <div className="hidden lg:block space-y-6 bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm h-fit">
            <div className="flex items-center justify-between border-b border-farm-100 pb-4">
              <h3 className="font-display font-bold text-base text-farm-950 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-farm-600" />
                Filter Harvests
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs text-farm-500 hover:text-farm-800 flex items-center gap-1 font-medium"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Search Input Filter */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Search Keyword</label>
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Honey, pepper, ragi..."
                  className="w-full bg-farm-50 text-sm border border-farm-200 rounded-xl pl-9 pr-3 py-2 text-farm-900 focus:outline-none focus:ring-2 focus:ring-farm-600"
                />
                <Search className="w-4 h-4 text-farm-400 absolute left-3 top-3" />
              </div>
            </div>

            {/* Organic Checkbox */}
            <div className="pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-farm-900">
                <input
                  type="checkbox"
                  checked={isOrganic}
                  onChange={(e) => setIsOrganic(e.target.checked)}
                  className="w-4 h-4 text-farm-700 rounded border-farm-300 focus:ring-farm-600"
                />
                <span>100% Certified Organic Only</span>
              </label>
            </div>

            {/* Category Radio / List */}
            <div className="space-y-2 pt-2 border-t border-farm-100">
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Categories</label>
              <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left text-xs font-medium px-3 py-2 rounded-xl transition-colors ${
                    selectedCategory === '' ? 'bg-farm-900 text-white font-semibold' : 'text-farm-700 hover:bg-farm-50'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left text-xs font-medium px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                      selectedCategory === cat.slug ? 'bg-farm-900 text-white font-semibold' : 'text-farm-700 hover:bg-farm-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-70">({cat._count?.products || 0})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Farm Region State Filter */}
            <div className="space-y-2 pt-2 border-t border-farm-100">
              <label className="text-xs font-semibold text-farm-900 uppercase tracking-wider">Farm Location</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full bg-farm-50 border border-farm-200 rounded-xl text-xs py-2 px-3 text-farm-900 focus:outline-none focus:ring-2 focus:ring-farm-600"
              >
                <option value="">All Indian States</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Kerala">Kerala</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Maharashtra">Maharashtra</option>
              </select>
            </div>

          </div>

          {/* Right Product Grid */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Top Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-farm-100 shadow-farm-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs font-semibold text-farm-700">
                Showing <strong className="text-farm-950">{products.length}</strong> products available
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-farm-50 border border-farm-200 rounded-xl text-xs py-2 px-3 text-farm-900 focus:outline-none focus:ring-2 focus:ring-farm-600"
                >
                  <option value="newest">Sort by Newest Harvest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>

                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden px-4 py-2 bg-farm-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
                >
                  <Filter className="w-4 h-4" /> Filters
                </button>
              </div>
            </div>

            {/* Product Items List */}
            {loading ? (
              <div className="py-20 text-center text-farm-500 text-sm font-medium">
                Loading fresh farm produce...
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-farm-100 text-center space-y-3">
                <p className="text-base font-semibold text-farm-900">No products match your filter criteria.</p>
                <p className="text-xs text-farm-500">Try clearing your search query or selecting a different category.</p>
                <button
                  onClick={handleResetFilters}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-farm-800 text-white rounded-full text-xs font-semibold"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            )}

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
