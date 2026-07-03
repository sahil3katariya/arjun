import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImageWithSkeletonProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectRatio?: string; // e.g. "aspect-square"
  onClick?: () => void;
  fallbackSrc?: string;
  loading?: "lazy" | "eager";
}

export const ImageWithSkeleton: React.FC<ImageWithSkeletonProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspectRatio = 'aspect-square',
  onClick,
  fallbackSrc = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
  loading = 'lazy'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const currentSrc = hasError ? fallbackSrc : src;

  return (
    <div 
      className={`relative overflow-hidden bg-gray-100 ${aspectRatio} ${containerClassName}`}
      onClick={onClick}
    >
      {/* Precision Skeleton Loader Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-tr from-gray-100 via-gray-200/70 to-gray-100 animate-pulse">
          {/* Subtle gold accent shimmer light */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
          <ImageIcon className="w-8 h-8 text-gray-300 stroke-[1.5] mb-1" />
          <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">Loading Image...</span>
        </div>
      )}

      {/* Actual Image Component with Smooth Fade-In */}
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
        className={`${className} transition-opacity duration-500 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
