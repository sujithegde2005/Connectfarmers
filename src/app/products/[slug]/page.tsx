'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FarmerCard from '@/components/customer/FarmerCard';
import { Star, ShieldCheck, MapPin, ShoppingBag, Check, ArrowLeft, Truck, Sprout, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);

  useEffect(() => {
    if (slug) fetchProductDetails();
  }, [slug]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${slug}`);
      const data = await res.json();
      if (data.product) {
        setProduct(data.product);
        if (data.product.images && data.product.images.length > 0) {
          setSelectedImage(data.product.images[0].url);
        }
        if (data.product.variants && data.product.variants.length > 0) {
          setSelectedVariantId(data.product.variants[0].id);
        }
      }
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
          Loading product details...
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <h2 className="font-display font-bold text-2xl text-farm-950">Product Not Found</h2>
          <p className="text-sm text-farm-600">The product listing you requested does not exist or has been archived.</p>
          <button
            onClick={() => router.push('/products')}
            className="px-6 py-2.5 bg-farm-800 text-white rounded-full text-xs font-semibold"
          >
            Back to Products Catalog
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const selectedVariant = product.variants?.find((v: any) => v.id === selectedVariantId);
  const currentPrice = selectedVariant
    ? (selectedVariant.discountPrice || selectedVariant.price)
    : (product.discountPrice || product.price);
  const originalPrice = selectedVariant
    ? selectedVariant.price
    : product.price;

  const handleAddToCart = async () => {
    setAddingToCart(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          variantId: selectedVariantId,
          quantity,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        alert(errData.error || 'Could not add item to cart');
        return;
      }

      setAddSuccess(true);
      setTimeout(() => setAddSuccess(false), 2500);
    } catch {
      alert('Error adding item to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        {/* Back Link */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1 text-xs font-bold text-farm-600 hover:text-farm-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full bg-white rounded-3xl overflow-hidden border border-farm-100 shadow-farm-sm">
              <img
                src={selectedImage || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isOrganic && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1 bg-farm-900/90 text-farm-100 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-harvest-400" />
                  100% Certified Organic
                </span>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img: any) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.url)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === img.url ? 'border-farm-900 shadow-md' : 'border-farm-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={product.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Purchase Form */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Farmer & Location Badge */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-farm-600 bg-farm-100 px-3 py-1 rounded-full border border-farm-200">
                {product.category?.name}
              </span>
              <span className="text-xs text-farm-500 font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-farm-600" />
                {product.farmer?.farmName} ({product.farmer?.locationState})
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-farm-950 leading-tight">
              {product.name}
            </h1>

            {/* Rating Summary */}
            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1 text-harvest-500">
                <Star className="w-4 h-4 fill-harvest-400 text-harvest-400" />
                <span className="font-bold text-farm-950">{product.rating || 4.9}</span>
              </div>
              <span className="text-farm-300">•</span>
              <span className="text-xs text-farm-600 font-medium">{product.reviewCount || 12} Verified Customer Reviews</span>
            </div>

            {/* Pricing Box */}
            <div className="bg-white p-6 rounded-3xl border border-farm-100 shadow-farm-sm space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-3xl text-farm-950">
                  {formatPrice(currentPrice)}
                </span>
                {currentPrice < originalPrice && (
                  <span className="text-sm text-farm-400 line-through">
                    {formatPrice(originalPrice)}
                  </span>
                )}
                <span className="text-xs font-semibold text-farm-600">
                  / {selectedVariant ? selectedVariant.variantName : product.unit}
                </span>
              </div>

              {/* Variants Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-farm-100">
                  <label className="text-xs font-bold text-farm-900 uppercase tracking-wider">Select Pack Variant:</label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v: any) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          selectedVariantId === v.id
                            ? 'bg-farm-900 text-white border-farm-900 shadow-sm'
                            : 'bg-farm-50 text-farm-700 border-farm-200 hover:border-farm-400'
                        }`}
                      >
                        {v.variantName} - {formatPrice(v.discountPrice || v.price)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Modifier & Add to Cart */}
              <div className="flex items-center gap-4 pt-4 border-t border-farm-100">
                <div className="flex items-center border border-farm-200 rounded-full bg-farm-50 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-farm-800 hover:bg-white text-sm"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-farm-950">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-farm-800 hover:bg-white text-sm"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                  className={`flex-1 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-farm-md transition-all ${
                    addSuccess
                      ? 'bg-emerald-600 text-white'
                      : 'bg-harvest-500 hover:bg-harvest-600 text-farm-950'
                  }`}
                >
                  {addSuccess ? (
                    <>
                      <Check className="w-5 h-5" /> Added to Your Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" /> Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Product Description */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-base text-farm-950">About This Farm Product</h3>
              <p className="text-sm text-farm-700 leading-relaxed font-normal">
                {product.description}
              </p>
            </div>

            {/* Farmer Highlight Profile Card */}
            {product.farmer && (
              <div className="pt-4 border-t border-farm-100">
                <h3 className="font-display font-bold text-base text-farm-950 mb-3">Meet The Farmer</h3>
                <FarmerCard farmer={product.farmer} />
              </div>
            )}

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
