import React, { useState } from "react";
import { motion, type Variants } from "motion/react";
import { Flower as FlowerIcon, ImageOff } from "lucide-react";
import type { Flower, ColorSection } from "../constants";

interface FlowerCardProps {
  key?: React.Key;
  flower: Flower;
  section: ColorSection;
  index: number;
  variants?: Variants;
}

const OPTIMIZED_URL_CACHE = new Map<string, string>();

/**
 * Optimizes external image URLs for ultra-low latency and minimal payload.
 * Memoizes generated URLs in O(1) lookup cache and applies edge compression.
 */
export function getOptimizedImageUrl(
  url: string,
  width = 600,
  height = 450,
  quality = 75
): string {
  if (!url) return "";
  const cacheKey = `${url}|${width}|${height}|${quality}`;
  const cached = OPTIMIZED_URL_CACHE.get(cacheKey);
  if (cached !== undefined) return cached;

  let result = url;
  try {
    if (url.includes("images.pexels.com")) {
      const parsed = new URL(url);
      parsed.searchParams.set("auto", "compress,format");
      parsed.searchParams.set("cs", "tinysrgb");
      parsed.searchParams.set("w", width.toString());
      parsed.searchParams.set("h", height.toString());
      parsed.searchParams.set("fit", "crop");
      parsed.searchParams.set("q", quality.toString());
      result = parsed.toString();
    } else if (url.includes("images.unsplash.com")) {
      const parsed = new URL(url);
      parsed.searchParams.set("auto", "format");
      parsed.searchParams.set("fit", "crop");
      parsed.searchParams.set("w", width.toString());
      parsed.searchParams.set("h", height.toString());
      parsed.searchParams.set("q", quality.toString());
      result = parsed.toString();
    }
  } catch {
    if (url.includes("images.pexels.com")) {
      const sep = url.includes("?") ? "&" : "?";
      result = `${url}${sep}auto=compress,format&cs=tinysrgb&w=${width}&h=${height}&fit=crop&q=${quality}`;
    }
  }

  OPTIMIZED_URL_CACHE.set(cacheKey, result);
  return result;
}

export default function FlowerCard({ flower, section, index, variants }: FlowerCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const optimizedSrc = getOptimizedImageUrl(flower.image);
  const titleColor = section.id === "white" ? "#333333" : section.color;
  const cardNumber = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  return (
    <motion.div
      variants={variants}
      whileHover={{ 
        y: -6, 
        scale: 1.015,
        transition: { duration: 0.25, ease: "easeOut" } 
      }}
      className="group flex flex-col bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-white/60 hover:border-white/90"
    >
      {/* Consistent Aspect Ratio Image Container */}
      <div 
        className="relative w-full aspect-[4/3] overflow-hidden bg-stone-100"
        style={{
          backgroundColor: section.id === "white" ? "#f5f5f5" : `${section.color}12`
        }}
      >
        {/* Skeleton Shimmer while loading */}
        {!isLoaded && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center animate-pulse bg-gradient-to-tr from-stone-200/40 via-stone-100/60 to-stone-200/40">
            <FlowerIcon 
              className="w-8 h-8 opacity-25 animate-spin" 
              style={{ animationDuration: "8s", color: section.color }} 
            />
          </div>
        )}

        {/* Fallback Display in case an external host drops */}
        {hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-stone-100/80">
            <ImageOff className="w-8 h-8 text-stone-400 mb-2" />
            <span className="text-xs font-serif italic text-stone-500">{flower.name}</span>
          </div>
        ) : (
          <img
            src={optimizedSrc}
            alt={flower.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              isLoaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-102 blur-[2px]"
            }`}
          />
        )}

        {/* Subtle decorative badge */}
        <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full backdrop-blur-md bg-white/80 border border-white/60 shadow-xs">
          <span 
            className="text-[10px] font-mono font-bold tracking-wider"
            style={{ color: titleColor }}
          >
            #{cardNumber}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <div className="flex justify-between items-baseline mb-2">
          <h3 
            className="font-serif italic text-2xl transition-colors duration-300 tracking-tight" 
            style={{ color: titleColor }}
          >
            {flower.name}
          </h3>
        </div>

        <p className="text-xs text-stone-600 leading-relaxed font-light mb-5 flex-1">
          {flower.description}
        </p>

        {/* Botanical Note Section */}
        <div className="mt-auto pt-3.5 border-t border-stone-200/70">
          <div className="flex items-center gap-1.5 mb-1">
            <span 
              className="w-1.5 h-1.5 rounded-full" 
              style={{ backgroundColor: section.color }} 
            />
            <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
              Botanical Note
            </span>
          </div>
          <p className="text-[11.5px] italic text-stone-700 font-medium leading-snug">
            {flower.funFact}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
