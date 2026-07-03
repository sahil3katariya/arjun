import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { submitInquiry } from '../services/api';
import { X, Send, Phone, Mail, User, ShieldCheck, CheckCircle2, Crown } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  onSuccess: (msg: string) => void;
  defaultType?: 'General Inquiry' | 'Product Quote' | 'Custom Order' | 'VIP Appointment';
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  product,
  onSuccess,
  defaultType = 'General Inquiry'
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState(product ? 'Product Quote' : defaultType);
  const [message, setMessage] = useState(
    product
      ? `I would like to inquire about "${product.name}" (SKU: ${product.sku}). Please contact me regarding viewings and availability.`
      : 'I would like to request a private consultation with a Parth Diamond Concierge.'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    try {
      await submitInquiry({
        name,
        email,
        phone,
        message,
        type: type as any,
        productId: product?.id,
        productName: product?.name,
        productSKU: product?.sku
      });
      onSuccess(`Thank you, ${name}. Your VIP inquiry has been received. Our Haute Concierge will contact you within 2 business hours.`);
      onClose();
    } catch (err) {
      console.error('Inquiry error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="inquiry-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 text-[#111111] shadow-2xl overflow-hidden"
          >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif text-xl font-medium text-[#111111]">
                {product ? 'Product Inquiry & Viewing' : 'Boutique Private Concierge'}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-[#111111] p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Product Summary if attached */}
          {product && (
            <div className="my-4 p-3.5 rounded-2xl bg-[#F9F9F9] border border-gray-200 flex items-center gap-3.5">
              <img
                src={product.images[0] || ''}
                alt=""
                className="w-12 h-12 rounded-xl object-cover bg-white border border-gray-200"
              />
              <div className="min-w-0 flex-1 text-xs">
                <span className="text-[#D4AF37] font-mono font-bold uppercase">{product.purity} • SKU: {product.sku}</span>
                <h4 className="font-serif font-medium text-[#111111] truncate">{product.name}</h4>
                <span className="text-[#111111] font-bold font-mono">${product.price.toLocaleString('en-US')}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Lady Victoria Sterling"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="parthdiamond201@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 9723042435"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Inquiry Nature
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="General Inquiry">General Boutique Inquiry</option>
                <option value="Product Quote">Product Quote & Price Lock</option>
                <option value="Custom Order">Bespoke Custom Jewellery Design</option>
                <option value="VIP Appointment">Private Salon Viewing Appointment</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Your Request / Preferences
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <p className="flex items-center gap-1.5 text-[10px] text-gray-400 font-light">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              Your privacy is strictly guarded under Parth Diamond Confidentiality terms.
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-[#D4AF37]" />
              <span>{isSubmitting ? 'Transmitting Request...' : 'Submit VIP Request'}</span>
            </button>
          </form>
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
