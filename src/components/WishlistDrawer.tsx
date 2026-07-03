import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemove: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onInquireWishlist: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemove,
  onSelectProduct,
  onInquireWishlist
}) => {
  const totalValuation = wishlist.reduce((acc, p) => acc + p.price, 0);
  const totalWeight = wishlist.reduce((acc, p) => acc + p.weightGrams, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="wishlist-drawer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full max-w-md h-full bg-white border-l border-gray-200 text-[#111111] flex flex-col justify-between shadow-2xl p-6 overflow-y-auto"
          >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
              <h3 className="font-serif text-lg font-medium text-[#111111]">Saved Wishlist</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-[#111111] text-xs font-mono font-bold">
                {wishlist.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-[#111111] rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 my-6 space-y-4 overflow-y-auto pr-1">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400 space-y-3">
                <Heart className="w-12 h-12 text-gray-200 stroke-[1]" />
                <p className="text-sm font-medium text-gray-600">Your wishlist is currently empty.</p>
                <p className="text-xs text-gray-400 font-light">Explore Our Collections to bookmark your favorite gold jewellery pieces.</p>
              </div>
            ) : (
              wishlist.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#F9F9F9] border border-gray-200 hover:border-[#111111] flex items-center gap-3.5 transition-all group"
                >
                  <ImageWithSkeleton
                    src={item.images[0] || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80'}
                    alt={item.name}
                    containerClassName="w-16 h-16 rounded-xl border border-gray-200 shrink-0 cursor-pointer"
                    className="w-full h-full object-cover"
                    aspectRatio="aspect-square"
                    onClick={() => {
                      onSelectProduct(item);
                      onClose();
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-mono text-[#D4AF37] uppercase font-bold">
                      {item.purity} • {item.weightGrams}g
                    </span>
                    <h4
                      onClick={() => {
                        onSelectProduct(item);
                        onClose();
                      }}
                      className="text-xs font-serif font-medium text-[#111111] truncate hover:text-[#D4AF37] cursor-pointer"
                    >
                      {item.name}
                    </h4>
                    <div className="text-sm font-bold text-[#111111] font-mono mt-0.5">
                      ${item.price.toLocaleString('en-US')}
                    </div>
                  </div>

                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>


          {/* Footer & Bulk Action */}
          {wishlist.length > 0 && (
            <div className="pt-4 border-t border-gray-100 space-y-4">
              <div className="bg-[#F9F9F9] p-4 rounded-2xl border border-gray-200 text-xs font-sans space-y-1.5">
                <div className="flex justify-between text-gray-500 font-light">
                  <span>Total Gold Weight:</span>
                  <span className="text-[#111111] font-mono font-bold">{totalWeight.toFixed(1)} Grams</span>
                </div>
                <div className="flex justify-between text-gray-500 font-light">
                  <span>Est. Portfolio Value:</span>
                  <span className="text-[#111111] font-mono font-bold">${totalValuation.toLocaleString('en-US')}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onInquireWishlist();
                  onClose();
                }}
                className="w-full py-4 px-6 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Request Portfolio Quote</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>
          )}
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
