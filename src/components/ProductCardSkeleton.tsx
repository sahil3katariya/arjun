import React from 'react';

interface ProductCardSkeletonProps {
  count?: number;
}

export const ProductCardSkeleton: React.FC<ProductCardSkeletonProps> = ({ count = 1 }) => {
  const cards = Array.from({ length: count });

  return (
    <>
      {cards.map((_, index) => (
        <div
          key={index}
          className="relative rounded-2xl bg-white border border-gray-200 overflow-hidden flex flex-col justify-between shadow-xs animate-pulse"
        >
          {/* Top Badges Skeleton */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
            <div className="flex flex-col gap-1.5 items-start">
              {/* Purity badge */}
              <div className="w-16 h-5 rounded-full bg-gray-200/90 shadow-xs" />
              {/* Optional secondary badge placeholder */}
              <div className="w-14 h-4 rounded-full bg-gray-200/70" />
            </div>

            {/* Heart button placeholder */}
            <div className="w-8 h-8 rounded-full bg-gray-200/90 shadow-xs" />
          </div>

          {/* Product Image Stage Skeleton */}
          <div className="relative aspect-square bg-gray-100 overflow-hidden flex items-center justify-center">
            {/* Shimmer light effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/60 to-transparent -translate-x-full animate-[shimmer_1.8s_infinite]" />
            <div className="w-12 h-12 rounded-full bg-gray-200/60 flex items-center justify-center">
              <div className="w-6 h-6 rounded-md bg-gray-300/60" />
            </div>
          </div>

          {/* Product Information Skeleton */}
          <div className="p-5 flex-1 flex flex-col justify-between bg-white space-y-4">
            <div className="space-y-2.5">
              {/* Category & Weight line */}
              <div className="flex items-center justify-between">
                <div className="w-20 h-3 bg-gray-200 rounded-md" />
                <div className="w-14 h-3 bg-gray-200 rounded-md" />
              </div>

              {/* Title lines */}
              <div className="space-y-1.5 pt-1">
                <div className="w-5/6 h-4 bg-gray-200 rounded-md" />
                <div className="w-3/5 h-4 bg-gray-200 rounded-md" />
              </div>

              {/* Description lines */}
              <div className="space-y-1.5 pt-1">
                <div className="w-full h-3 bg-gray-100 rounded-md" />
                <div className="w-4/5 h-3 bg-gray-100 rounded-md" />
              </div>
            </div>

            {/* Pricing and Action Footer Skeleton */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="w-16 h-2.5 bg-gray-200 rounded-md" />
                <div className="w-24 h-5 bg-gray-200 rounded-md" />
              </div>

              {/* Button skeleton */}
              <div className="w-20 h-8 rounded-full bg-gray-200" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};
