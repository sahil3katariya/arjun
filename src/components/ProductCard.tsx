import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { Heart, Eye, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onInquire: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onInquire
}) => {
  const mainImage = product.images[0] || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-2xl bg-white border border-gray-200 hover:border-[#D4AF37]/60 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xs hover:shadow-xl"
    >
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1 items-start">
          <span className="px-2.5 py-1 rounded-full bg-white/90 border border-gray-200 text-[#111111] text-[10px] font-mono font-bold tracking-wider uppercase backdrop-blur-md shadow-xs">
            {product.purity}
          </span>
          {product.trending && (
            <span className="px-2 py-0.5 rounded-full bg-[#111111] text-[#D4AF37] text-[9px] font-extrabold uppercase tracking-widest shadow-xs">
              Trending
            </span>
          )}
          {product.bestseller && (
            <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#111111] border border-[#D4AF37]/40 text-[9px] font-extrabold uppercase tracking-widest shadow-xs">
              Bestseller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`pointer-events-auto p-2 rounded-full border backdrop-blur-md transition-all cursor-pointer shadow-xs ${
            isWishlisted
              ? 'bg-[#111111] text-[#D4AF37] border-[#111111] scale-110 shadow-md'
              : 'bg-white/80 text-gray-500 border-gray-200 hover:text-[#111111] hover:border-gray-400'
          }`}
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#D4AF37]' : ''}`} />
        </button>
      </div>

      {/* Product Image Stage */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer group"
      >
        <ImageWithSkeleton
          src={mainImage}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          aspectRatio="aspect-square"
          loading="lazy"
        />

        {/* Hover Quick Action */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full py-2.5 px-4 rounded-full bg-white text-[#111111] font-bold text-[11px] uppercase tracking-widest border border-gray-200 flex items-center justify-center gap-2 hover:bg-[#111111] hover:text-white transition-colors cursor-pointer shadow-lg"
          >
            <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>View Details & Specs</span>
          </button>
        </div>
      </div>


      {/* Product Information */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase font-mono tracking-widest text-gray-400 mb-1.5">
            <span className="text-[#D4AF37] font-bold">{product.category}</span>
            <span>{product.weightGrams}g Gold</span>
          </div>

          <h3 
            onClick={() => onQuickView(product)}
            className="font-serif text-lg font-normal text-[#111111] hover:text-[#D4AF37] cursor-pointer line-clamp-2 transition-colors leading-snug tracking-tight"
          >
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 font-sans font-light mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing and Action Footer */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-medium">Estimated Value</div>
            <div className="text-base sm:text-lg font-bold text-[#111111] font-mono tracking-tight">
              ${product.price.toLocaleString('en-US')}
            </div>
          </div>

          <button
            onClick={() => onInquire(product)}
            className="py-2 px-3.5 rounded-full bg-[#111111] text-white hover:bg-[#D4AF37] text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Inquire</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
