import React from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types/sipSpark';
import { formatINR } from '../utils/whatsapp';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart } = useStore();
  const defaultPack = product.packOptions[0];

  return (
    <article className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#F3B7D0]">
      <button
        type="button"
        onClick={() => navigate({ page: 'product', slug: product.slug })}
        className="relative aspect-[4/3] w-full bg-[#F4F4F6] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A93D6B]"
        aria-label={`View details for ${product.name}`}
      >
        <ProductMedia
          imageUrl={product.imageUrl}
          artworkVariant={product.artworkVariant}
          alt={`${product.name} — ${product.format}`}
          title={product.name}
          subtitle={product.format}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.format}</span>
          </div>

          <h3 className="text-base font-semibold text-zinc-900 leading-snug">
            <button
              type="button"
              onClick={() => navigate({ page: 'product', slug: product.slug })}
              className="text-left hover:text-[#A93D6B] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
            {product.shortNote}
          </p>
        </div>

        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-base font-semibold text-zinc-900 tabular-nums">
              {formatINR(defaultPack.price)}
            </span>
            <span className="text-xs text-zinc-500 ml-1.5">/ {defaultPack.label}</span>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, defaultPack.id, 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-zinc-900 bg-[#FDEBF2] hover:bg-[#F9D5E5] border border-[#F3B7D0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A93D6B]"
          >
            <Plus className="w-3.5 h-3.5 text-[#A93D6B]" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
