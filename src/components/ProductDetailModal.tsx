import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { 
  X, ShieldCheck, Heart, Share2, MessageSquare, PhoneCall, 
  Sparkles, Scale, Award, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onInquire: (product: Product) => void;
  onShare: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onInquire,
  onShare
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const images = product?.images && product.images.length > 0 ? product.images : ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85'];
  const currentImage = images[selectedImageIndex] || images[0];

  const whatsappMessage = product
    ? encodeURIComponent(
        `Hello Parth Diamond, I am interested in acquiring the "${product.name}" (SKU: ${product.sku}, ${product.purity}, ${product.weightGrams}g). Please advise on private view availability.`
      )
    : '';

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          key="product-detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-3xl overflow-hidden text-[#111111] shadow-2xl my-auto"
          >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white text-[#111111] border border-gray-200 text-xs font-mono font-bold shadow-xs">
                SKU: {product.sku}
              </span>
              <span className="text-xs text-gray-500 font-mono hidden sm:inline">
                | Certified 100% BIS Hallmarked
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onShare(product)}
                className="p-2 rounded-full border border-gray-200 hover:border-[#111111] text-gray-600 hover:text-[#111111] transition-colors cursor-pointer"
                title="Share Item"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-2 rounded-full border transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'border-gray-200 text-gray-600 hover:text-[#111111] hover:border-[#111111]'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full border border-gray-200 text-gray-400 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
            {/* Gallery Section */}
            <div className="space-y-4">
              <div 
                onClick={() => setIsZoomed(!isZoomed)}
                className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-[#F9F9F9] cursor-zoom-in group"
              >
                <ImageWithSkeleton
                  src={currentImage}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    isZoomed ? 'scale-150' : 'group-hover:scale-105'
                  }`}
                  aspectRatio="aspect-square"
                />
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/90 border border-gray-200 text-[10px] text-gray-600 backdrop-blur-md font-mono shadow-sm z-20">
                  {isZoomed ? 'Click to unzoom' : 'Click to zoom'}
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                        selectedImageIndex === idx
                          ? 'border-[#111111] scale-105 shadow-md'
                          : 'border-gray-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <ImageWithSkeleton src={img} alt="" className="w-full h-full object-cover" aspectRatio="aspect-square" />
                    </button>
                  ))}
                </div>
              )}
            </div>


            {/* Product Details Section */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] mb-2 uppercase tracking-widest font-bold">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span>{product.purity} Gold</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#111111] leading-tight tracking-tight">
                  {product.name}
                </h2>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-[#111111] font-mono">
                    ${product.price.toLocaleString('en-US')}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">
                    (Est Total including taxes)
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {product.description}
                </p>

                {/* Specifications Grid */}
                <div className="mt-6 grid grid-cols-2 gap-3 bg-[#F9F9F9] p-4 rounded-2xl border border-gray-200 text-xs font-sans">
                  <div className="flex items-center gap-2.5 text-gray-600">
                    <Scale className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                      <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">GOLD WEIGHT</span>
                      <strong className="text-[#111111] font-mono">{product.weightGrams} Grams</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-gray-600">
                    <Award className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                      <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">PURITY GRADE</span>
                      <strong className="text-[#111111] font-mono">{product.purity}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-gray-600">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                      <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">MAKING CHARGE</span>
                      <strong className="text-[#111111] font-mono">{product.makingChargePercent}% Artisan Fee</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-gray-600">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                      <span className="text-gray-400 block text-[9px] font-bold uppercase tracking-wider">AVAILABILITY</span>
                      <strong className="text-emerald-600 font-bold">{product.availability}</strong>
                    </div>
                  </div>
                </div>

                {product.gemstones && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-600 font-light">
                    <span className="text-[#111111] font-semibold">Gemstones & Diamonds:</span> {product.gemstones}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <a
                  href={`https://wa.me/4915567364807?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                  <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                  <span>Instant WhatsApp Concierge Inquiry</span>
                </a>

                <button
                  onClick={() => {
                    onInquire(product);
                    onClose();
                  }}
                  className="w-full py-3.5 px-4 rounded-full border border-gray-200 hover:bg-gray-100 text-[#111111] font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                  <span>Request Boutique Viewing Appointment</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
