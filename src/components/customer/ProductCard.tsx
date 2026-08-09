'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Star, MapPin, Check, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    discountPrice?: number | null;
    unit: string;
    isOrganic: boolean;
    isFeatured?: boolean;
    rating?: number;
    reviewCount?: number;
    images: { url: string }[];
    farmer: {
      farmName: string;
      slug: string;
      locationState: string;
      district?: string;
    };
    variants?: { id: string; variantName: string; price: number; discountPrice?: number | null }[];
  };
  onAddToCart?: (productId: string, variantId?: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants && product.variants.length > 0 ? product.variants[0].id : undefined
  );
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const currentPrice = selectedVariant
    ? (selectedVariant.discountPrice || selectedVariant.price)
    : (product.discountPrice || product.price);
  const originalPrice = selectedVariant
    ? selectedVariant.price
    : product.price;

  const hasDiscount = currentPrice < originalPrice;
  const imageUrl = product.images[0]?.url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80';

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      if (onAddToCart) {
        await onAddToCart(product.id, selectedVariantId);
      } else {
        const res = await fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            productId: product.id,
            variantId: selectedVariantId,
            quantity: 1,
          }),
        });
        if (!res.ok) {
          const errData = await res.json();
          alert(errData.error || 'Failed to add to cart');
          setIsAdding(false);
          return;
        }
      }
      setAddedSuccess(true);
      setTimeout(() => setAddedSuccess(false), 2000);
    } catch {
      // ignore
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-farm-100 shadow-farm-sm hover:shadow-farm-md hover:border-farm-200 transition-all duration-300 flex flex-col justify-between">
      
      {/* Product Image & Badges */}
      <div className="relative aspect-square w-full bg-farm-50 overflow-hidden">
        <Link href={`/products/${product.slug}`}>
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isOrganic && (
            <span className="inline-flex items-center gap-1 bg-farm-900/90 text-farm-100 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border border-farm-700/50">
              <Sparkles className="w-3 h-3 text-harvest-400" />
              100% Organic
            </span>
          )}
          {product.isFeatured && (
            <span className="inline-flex items-center gap-1 bg-harvest-500 text-farm-950 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-sm">
              Featured Crop
            </span>
          )}
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 text-xs font-semibold text-farm-950">
          <Star className="w-3.5 h-3.5 fill-harvest-400 text-harvest-400" />
          <span>{product.rating || 4.9}</span>
          {product.reviewCount ? <span className="text-farm-400 text-[10px]">({product.reviewCount})</span> : null}
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Farmer & Location Info */}
          <Link
            href={`/farmers/${product.farmer.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-farm-600 hover:text-farm-800 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-farm-500" />
            <span>{product.farmer.farmName}</span>
            <span className="text-farm-300">•</span>
            <span className="text-farm-500">{product.farmer.district || product.farmer.locationState}</span>
          </Link>

          {/* Product Name */}
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-display font-semibold text-base text-farm-950 line-clamp-2 group-hover:text-farm-700 transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Variants Selector */}
        {product.variants && product.variants.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariantId(v.id)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-all ${
                  selectedVariantId === v.id
                    ? 'bg-farm-900 text-white border-farm-900 shadow-sm'
                    : 'bg-farm-50 text-farm-700 border-farm-200 hover:border-farm-400'
                }`}
              >
                {v.variantName}
              </button>
            ))}
          </div>
        )}

        {/* Pricing & Add to Cart */}
        <div className="pt-3 border-t border-farm-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-farm-950">
                {formatPrice(currentPrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-farm-400 line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-farm-500 font-medium">
              / {selectedVariant ? selectedVariant.variantName : product.unit}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`px-3.5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all shadow-farm-sm ${
              addedSuccess
                ? 'bg-emerald-600 text-white'
                : 'bg-farm-700 hover:bg-farm-800 text-white hover:shadow-farm-md'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
