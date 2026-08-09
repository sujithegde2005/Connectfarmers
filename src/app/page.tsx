import React from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/customer/ProductCard';
import FarmerCard from '@/components/customer/FarmerCard';
import { prisma } from '@/lib/prisma';
import { Sprout, ShieldCheck, Heart, ArrowRight, Truck, Award, Users, Search, CheckCircle2, ChevronRight } from 'lucide-react';

export const revalidate = 60; // ISR 60s

export default async function HomePage() {
  // Fetch Featured Products, Categories, Farmers, and Seasonal Items
  const [categories, featuredProducts, featuredFarmers, seasonalProducts] = await Promise.all([
    prisma.category.findMany({
      take: 12,
      orderBy: { sortOrder: 'asc' },
    }),
    prisma.product.findMany({
      where: { status: 'APPROVED', isFeatured: true },
      take: 8,
      include: {
        category: { select: { name: true, slug: true } },
        farmer: { select: { farmName: true, slug: true, locationState: true, district: true } },
        images: { orderBy: { sortOrder: 'asc' } },
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
    prisma.farmerProfile.findMany({
      where: { status: 'APPROVED' },
      take: 4,
      include: {
        user: { select: { fullName: true } },
        _count: { select: { products: true } },
      },
    }),
    prisma.product.findMany({
      where: { status: 'APPROVED', isOrganic: true },
      take: 4,
      include: {
        category: { select: { name: true, slug: true } },
        farmer: { select: { farmName: true, slug: true, locationState: true, district: true } },
        images: { orderBy: { sortOrder: 'asc' } },
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1">
        
        {/* =================================================== */}
        {/* 1. HERO SECTION */}
        {/* =================================================== */}
        <section className="relative bg-farm-900 text-white overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4caf50_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Hero Left Content */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-farm-800/80 border border-farm-700/80 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-harvest-300 backdrop-blur-md">
                  <Sprout className="w-4 h-4 text-harvest-400" />
                  <span>Connecting 10,000+ Indian Farmers Directly with Conscious Buyers</span>
                </div>

                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] text-white">
                  Buy directly from <br />
                  <span className="harvest-gradient-text">farmers & local producers.</span>
                </h1>

                <p className="text-farm-200 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  Discover authentic, chemical-free honey, single-origin spices, ancient millets, and fresh farm harvests. Grown naturally with care in Western Ghats and coastal farms.
                </p>

                {/* Hero Search Bar */}
                <form action="/products" method="GET" className="max-w-xl mx-auto lg:mx-0 relative pt-2">
                  <div className="flex items-center bg-white rounded-full p-2 shadow-farm-lg border-2 border-farm-700/50">
                    <Search className="w-5 h-5 text-farm-500 ml-4 shrink-0" />
                    <input
                      type="text"
                      name="q"
                      placeholder="Search organic honey, ragi, spices, Alphonso mangoes..."
                      className="w-full bg-transparent text-farm-950 placeholder-farm-400 px-3 py-2 text-sm focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-harvest-500 hover:bg-harvest-600 text-farm-950 font-bold text-sm px-6 py-3 rounded-full transition-colors shrink-0 shadow-sm"
                    >
                      Find Fresh Produce
                    </button>
                  </div>
                </form>

                {/* Trust Badges */}
                <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-farm-300 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-harvest-400" />
                    <span>No Middlemen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-harvest-400" />
                    <span>Verified Organic Farms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-harvest-400" />
                    <span>100% Fair Farmer Pay</span>
                  </div>
                </div>
              </div>

              {/* Hero Right Media Showcase */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-farm-800">
                    <img
                      src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=80"
                      alt="Indian Farmer in Farm"
                      className="w-full h-[440px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-farm-950/90 via-transparent to-transparent" />
                    
                    {/* Floating Producer Highlight Badge */}
                    <div className="absolute bottom-6 left-6 right-6 farm-glass p-4 rounded-2xl border border-white/20 text-farm-950 shadow-lg">
                      <div className="flex items-center gap-3">
                        <img
                          src="https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=200&q=80"
                          alt="Ravi Kumar"
                          className="w-12 h-12 rounded-full object-cover border-2 border-farm-600"
                        />
                        <div>
                          <p className="text-xs font-bold text-farm-900 uppercase tracking-wider">Featured Producer</p>
                          <h4 className="font-display font-bold text-sm text-farm-950">Ravi Organic Farm, Coorg</h4>
                          <p className="text-[11px] text-farm-700">"Growing natural cardamom & wild forest honey since 2008."</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* 2. BROWSE CATEGORIES */}
        {/* =================================================== */}
        <section className="py-16 bg-white border-b border-farm-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold tracking-wider text-farm-600 uppercase">Explore By Category</span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-farm-950 mt-1">
                  Fresh Farm Categories
                </h2>
              </div>
              <Link href="/products" className="text-xs font-bold text-farm-700 hover:text-farm-900 flex items-center gap-1">
                View All Categories <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group bg-farm-50/60 hover:bg-farm-100/80 p-5 rounded-2xl border border-farm-100 hover:border-farm-300 transition-all text-center flex flex-col items-center justify-center gap-3 shadow-farm-sm hover:shadow-farm-md"
                >
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                    {cat.icon || '🌱'}
                  </div>
                  <span className="font-display font-semibold text-xs sm:text-sm text-farm-900 line-clamp-2">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* 3. FEATURED PRODUCTS */}
        {/* =================================================== */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold tracking-wider text-harvest-600 uppercase">Handpicked Harvests</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-farm-950 mt-1">
                Featured Farm Products
              </h2>
            </div>
            <Link
              href="/products?featured=true"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-farm-700 hover:text-farm-900"
            >
              <span>See All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod as any} />
            ))}
          </div>
        </section>

        {/* =================================================== */}
        {/* 4. FEATURED FARMERS */}
        {/* =================================================== */}
        <section className="py-20 bg-farm-100/40 border-y border-farm-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-xs font-bold tracking-wider text-farm-700 uppercase">Meet The Producers</span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-farm-950 mt-1">
                  Featured Local Farmers
                </h2>
              </div>
              <Link href="/farmers" className="text-sm font-bold text-farm-700 hover:text-farm-900 flex items-center gap-1">
                View All Farmers <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredFarmers.map((farmer) => (
                <FarmerCard key={farmer.id} farmer={farmer} />
              ))}
            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* 5. WHY CONNECTFARMER & HOW IT WORKS */}
        {/* =================================================== */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold tracking-wider text-harvest-600 uppercase">Transparent Marketplace</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-farm-950">
                Why Choose ConnectFarmer?
              </h2>
              <p className="text-farm-600 text-sm leading-relaxed">
                We empower real Indian agricultural producers while providing consumers 100% traceable, chemical-free food produce.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="bg-farm-50/70 p-8 rounded-3xl border border-farm-100 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-farm-800 text-harvest-400 mx-auto flex items-center justify-center shadow-md">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-lg text-farm-950">Guaranteed Authenticity</h3>
                <p className="text-xs text-farm-700 leading-relaxed">
                  Every farmer on our platform goes through mandatory document check and farm verification.
                </p>
              </div>

              <div className="bg-farm-50/70 p-8 rounded-3xl border border-farm-100 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-farm-800 text-harvest-400 mx-auto flex items-center justify-center shadow-md">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-lg text-farm-950">100% Direct Fair Revenue</h3>
                <p className="text-xs text-farm-700 leading-relaxed">
                  Farmers set their own prices and receive direct payments without commission cuts from traders.
                </p>
              </div>

              <div className="bg-farm-50/70 p-8 rounded-3xl border border-farm-100 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-farm-800 text-harvest-400 mx-auto flex items-center justify-center shadow-md">
                  <Truck className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-lg text-farm-950">Eco-Friendly Shipping</h3>
                <p className="text-xs text-farm-700 leading-relaxed">
                  Directly dispatched from farm locations in eco-friendly packaging ensuring minimal food miles.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* =================================================== */}
        {/* 6. CALL TO ACTION FOR FARMERS */}
        {/* =================================================== */}
        <section className="py-20 bg-gradient-to-br from-farm-900 via-farm-800 to-farm-950 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 bg-harvest-500/20 text-harvest-300 border border-harvest-500/40 px-4 py-1.5 rounded-full text-xs font-semibold">
                <Sprout className="w-4 h-4" />
                <span>For Farmers & Local Producers</span>
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">
                Are you a farmer? <br />
                <span className="text-harvest-400">Sell your produce directly to consumers nationwide.</span>
              </h2>

              <p className="text-farm-200 text-sm sm:text-base leading-relaxed">
                Join ConnectFarmer today. Create your farm profile, showcase your farming practices, set your prices, and start receiving direct orders.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/farmer-register"
                  className="w-full sm:w-auto px-8 py-4 bg-harvest-500 hover:bg-harvest-600 text-farm-950 font-bold rounded-full text-sm transition-all shadow-lg hover:shadow-xl"
                >
                  Register Your Farm Now
                </Link>
                <Link
                  href="/farmers"
                  className="w-full sm:w-auto px-8 py-4 bg-farm-800 hover:bg-farm-700 text-white font-semibold rounded-full text-sm border border-farm-600 transition-all"
                >
                  Learn How It Works
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
