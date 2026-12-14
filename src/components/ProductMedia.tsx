import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ProductMediaProps {
  imageUrl?: string;
  artworkVariant?: 'blush-flight' | 'atelier-case';
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function ProductMedia({
  imageUrl,
  artworkVariant,
  alt,
  title,
  subtitle,
  className = '',
}: ProductMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  // Custom typographic + inline SVG studio visual for Tasting Packs or fallback
  const isAtelier = artworkVariant === 'atelier-case';

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center p-6 select-none ${
        isAtelier
          ? 'bg-gradient-to-br from-[#F4F4F6] via-[#FFFFFF] to-[#FDEBF2]'
          : 'bg-gradient-to-br from-[#FDEBF2] via-[#FFFFFF] to-[#F4F4F6]'
      } ${className}`}
    >
      <div className="w-full max-w-[220px] bg-white border border-zinc-200 rounded-xl p-5 shadow-xs text-center space-y-3">
        <div className="flex items-center justify-center gap-1.5">
          {[0, 1, 2].map((idx) => (
            <svg
              key={idx}
              viewBox="0 0 36 86"
              className="w-8 h-16"
              aria-hidden="true"
            >
              <rect
                x="13"
                y="4"
                width="10"
                height="6"
                rx="1.5"
                fill="#D2D2D8"
              />
              <path
                d="M14 10 L22 10 L24 24 C27 28 28 33 28 38 L28 78 C28 80.5 26 82 23.5 82 L12.5 82 C10 82 8 80.5 8 78 L8 38 C8 33 9 28 12 24 Z"
                fill={idx === 1 ? '#F9D5E5' : idx === 0 ? '#FDEBF2' : '#F4F4F6'}
                stroke="#A1A1AA"
                strokeWidth="1.2"
              />
              <rect
                x="10"
                y="42"
                width="16"
                height="22"
                rx="1"
                fill="#FFFFFF"
                stroke="#E4E4E8"
                strokeWidth="0.8"
              />
              <line x1="13" y1="50" x2="23" y2="50" stroke="#A93D6B" strokeWidth="1.2" />
              <line x1="14" y1="55" x2="22" y2="55" stroke="#71717A" strokeWidth="0.9" />
            </svg>
          ))}
        </div>
        <div className="pt-1 border-t border-zinc-100">
          <p className="font-display text-sm font-semibold text-zinc-900 leading-snug">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs text-zinc-500 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
      <span className="sr-only">{alt}</span>
      {!imageUrl && !artworkVariant && (
        <Sparkles className="w-4 h-4 text-[#A93D6B] mt-2" aria-hidden="true" />
      )}
    </div>
  );
}
