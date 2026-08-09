import React from 'react';
import Link from 'next/link';
import { Sprout, Heart, ShieldCheck, Truck, RefreshCw, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-farm-950 text-farm-100 border-t border-farm-800 pt-16 pb-8">
      {/* Value Proposition Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-farm-800/80">
          
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-farm-900 text-harvest-400 border border-farm-800">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Direct From Farmers</h4>
              <p className="text-xs text-farm-300 mt-1 leading-relaxed">No middlemen. Fair prices for producers and fresh produce for customers.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-farm-900 text-harvest-400 border border-farm-800">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">100% Guaranteed Quality</h4>
              <p className="text-xs text-farm-300 mt-1 leading-relaxed">Verified farms, organic certifications, and chemical-free heritage crops.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-farm-900 text-harvest-400 border border-farm-800">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Fast Pan-India Delivery</h4>
              <p className="text-xs text-farm-300 mt-1 leading-relaxed">Carefully packed at the farm and delivered fresh directly to your door.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-farm-900 text-harvest-400 border border-farm-800">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-base">Transparent Sourcing</h4>
              <p className="text-xs text-farm-300 mt-1 leading-relaxed">Every item carries the name, farm story, and region of the producer.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
        
        {/* Column 1: Brand & Tagline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-harvest-500 flex items-center justify-center text-farm-950 font-bold">
              <Sprout className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-2xl text-white">
              Connect<span className="text-harvest-400">Farmer</span>
            </span>
          </div>
          <p className="text-farm-300 text-sm leading-relaxed max-w-sm">
            Empowering regional Indian farmers and connecting conscious consumers with authentic, chemical-free, and natural agricultural products.
          </p>
          <div className="pt-2 text-xs text-farm-400 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-harvest-400 shrink-0" />
            <span>Serving Karnataka, Kerala, Tamil Nadu, Maharashtra & across India</span>
          </div>
        </div>

        {/* Column 2: Popular Categories */}
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Categories</h5>
          <ul className="space-y-2.5 text-xs text-farm-300">
            <li><Link href="/products?category=honey" className="hover:text-harvest-300 transition-colors">Raw Forest Honey</Link></li>
            <li><Link href="/products?category=spices-herbs" className="hover:text-harvest-300 transition-colors">Coorg Spices & Herbs</Link></li>
            <li><Link href="/products?category=millets" className="hover:text-harvest-300 transition-colors">Ancient Millets & Ragi</Link></li>
            <li><Link href="/products?category=dairy-products" className="hover:text-harvest-300 transition-colors">A2 Vedic Gir Cow Ghee</Link></li>
            <li><Link href="/products?category=jackfruit-products" className="hover:text-harvest-300 transition-colors">Jackfruit Products</Link></li>
            <li><Link href="/products?category=fruits" className="hover:text-harvest-300 transition-colors">Organic Fruits & Mangoes</Link></li>
          </ul>
        </div>

        {/* Column 3: For Farmers */}
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">For Farmers</h5>
          <ul className="space-y-2.5 text-xs text-farm-300">
            <li><Link href="/farmer-register" className="hover:text-harvest-300 font-semibold text-harvest-400 transition-colors">Join as a Farmer</Link></li>
            <li><Link href="/farmer/login" className="hover:text-harvest-300 transition-colors">Farmer Portal Login</Link></li>
            <li><Link href="/farmers" className="hover:text-harvest-300 transition-colors">Farmer Directory</Link></li>
            <li><Link href="/farming-practices" className="hover:text-harvest-300 transition-colors">Farming Practices Guide</Link></li>
          </ul>
        </div>

        {/* Column 4: Platform & Support */}
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Platform</h5>
          <ul className="space-y-2.5 text-xs text-farm-300">
            <li><Link href="/about" className="hover:text-harvest-300 transition-colors">Our Mission</Link></li>
            <li><Link href="/orders" className="hover:text-harvest-300 transition-colors">Track Orders</Link></li>
            <li><Link href="/admin/login" className="hover:text-harvest-300 transition-colors text-farm-400">Admin Portal</Link></li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar & Domain Migration Note */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-farm-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-farm-400 gap-4">
        <p>© {new Date().getFullYear()} ConnectFarmer. All rights reserved. Connecting producers and consumers since 2016.</p>
        <div className="flex items-center gap-4 text-farm-400">
          <span>Development & Testing URL: <strong className="text-farm-200 font-mono">connectfarmers.com</strong></span>
          <span>•</span>
          <span>Production Target URL: <strong className="text-harvest-300 font-mono">connectfarmer.com</strong></span>
        </div>
      </div>
    </footer>
  );
}
