'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Search, User, Menu, X, Sprout, MapPin, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';

interface HeaderProps {
  user?: any;
}

export default function Header({ user: initialUser }: HeaderProps) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    fetchCartCount();
    if (!user) {
      fetch('/api/auth/me')
        .then((res) => res.json())
        .then((data) => {
          if (data.user) setUser(data.user);
        })
        .catch(() => {});
    }
  }, []);

  const fetchCartCount = async () => {
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      if (data.items) {
        const total = data.items.reduce((acc: number, item: any) => acc + item.quantity, 0);
        setCartCount(total);
      }
    } catch {
      // ignore
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 farm-glass border-b border-farm-100 shadow-farm-sm">
      {/* Top Banner Notice */}
      <div className="bg-farm-900 text-farm-100 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sprout className="w-3.5 h-3.5 text-harvest-400 animate-pulse" />
        <span>100% Direct Farm-Fresh & Organic Products from Verified Indian Farmers</span>
        <span className="hidden sm:inline text-farm-300">| Free Delivery on orders over ₹1,000</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-farm-600 to-farm-800 flex items-center justify-center text-white shadow-farm-md group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-harvest-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-tight text-farm-950 flex items-center gap-1">
                Connect<span className="text-farm-600">Farmer</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-farm-700 -mt-1">
                Farm to Doorstep Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Global Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search honey, ragi, spices, organic mangoes, farmers..."
              className="w-full bg-white text-farm-900 placeholder-farm-400 pl-11 pr-24 py-2.5 rounded-full border border-farm-200 focus:outline-none focus:ring-2 focus:ring-farm-600 focus:border-transparent text-sm shadow-sm"
            />
            <Search className="w-4 h-4 text-farm-400 absolute left-4 top-3.5" />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-farm-700 hover:bg-farm-800 text-white rounded-full text-xs font-medium transition-colors"
            >
              Search
            </button>
          </form>

          {/* Navigation Links & Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/products" className="text-sm font-medium text-farm-800 hover:text-farm-600 transition-colors">
              Explore Products
            </Link>
            <Link href="/farmers" className="text-sm font-medium text-farm-800 hover:text-farm-600 transition-colors">
              Meet Farmers
            </Link>
            <Link href="/farmers#onboard" className="text-sm font-semibold text-harvest-700 hover:text-harvest-800 bg-harvest-100 px-3 py-1.5 rounded-full transition-colors">
              Sell as a Farmer
            </Link>
          </div>

          {/* User & Cart Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative p-2.5 text-farm-800 hover:text-farm-600 hover:bg-farm-100/60 rounded-full transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-harvest-500 text-farm-950 font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth Dropdown / Buttons */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 bg-white border border-farm-200 py-1.5 px-3 rounded-full hover:bg-farm-50 text-sm font-medium text-farm-900 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-farm-600 text-white flex items-center justify-center text-xs font-bold">
                    {user.fullName.charAt(0)}
                  </div>
                  <span className="hidden sm:inline max-w-[120px] truncate">{user.fullName}</span>
                  <ChevronDown className="w-4 h-4 text-farm-500" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-farm-lg border border-farm-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-farm-100">
                      <p className="text-xs font-semibold text-farm-900">{user.fullName}</p>
                      <p className="text-[11px] text-farm-500 truncate">{user.email}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-farm-100 text-farm-700">
                        {user.role}
                      </span>
                    </div>

                    {user.role === 'ADMIN' && (
                      <Link
                        href="/admin/dashboard"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-farm-800 hover:bg-farm-50"
                      >
                        <LayoutDashboard className="w-4 h-4 text-farm-600" />
                        Admin Portal
                      </Link>
                    )}

                    {user.role === 'FARMER' && (
                      <Link
                        href="/farmer/dashboard"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-farm-800 hover:bg-farm-50"
                      >
                        <LayoutDashboard className="w-4 h-4 text-farm-600" />
                        Farmer Portal
                      </Link>
                    )}

                    <Link
                      href="/orders"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-farm-800 hover:bg-farm-50"
                    >
                      <ShoppingBag className="w-4 h-4 text-farm-600" />
                      My Orders
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-xs sm:text-sm font-medium text-farm-800 hover:text-farm-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-xs sm:text-sm font-semibold bg-farm-700 hover:bg-farm-800 text-white rounded-full transition-all shadow-farm-sm hover:shadow-farm-md"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-farm-800 hover:bg-farm-100 rounded-lg transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-farm-100 px-4 py-6 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products & farmers..."
              className="w-full bg-farm-50 text-farm-900 placeholder-farm-400 pl-10 pr-4 py-2.5 rounded-full border border-farm-200 text-sm focus:outline-none focus:ring-2 focus:ring-farm-600"
            />
            <Search className="w-4 h-4 text-farm-400 absolute left-3.5 top-3.5" />
          </form>

          <nav className="flex flex-col space-y-3 pt-2">
            <Link
              href="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-medium text-farm-800 hover:text-farm-600 py-1.5"
            >
              Explore Products
            </Link>
            <Link
              href="/farmers"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-medium text-farm-800 hover:text-farm-600 py-1.5"
            >
              Meet Farmers
            </Link>
            <Link
              href="/farmer-register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-semibold text-harvest-700 bg-harvest-100 px-4 py-2 rounded-xl text-center"
            >
              Register as a Farmer
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
