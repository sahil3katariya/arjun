import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GoldPurity } from '../types';
import { submitCustomOrder } from '../services/api';
import { Sparkles, Hammer, Upload, Send, ShieldCheck, CheckCircle2, Crown } from 'lucide-react';

interface CustomOrderStudioProps {
  onSuccess: (msg: string) => void;
}

export const CustomOrderStudio: React.FC<CustomOrderStudioProps> = ({ onSuccess }) => {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Bridal Collections');
  const [preferredPurity, setPreferredPurity] = useState<GoldPurity>('22K (916)');
  const [targetWeightGrams, setTargetWeightGrams] = useState<number>(35);
  const [budgetUSD, setBudgetUSD] = useState<number>(4500);
  const [description, setDescription] = useState('');
  const [referenceImageUrl, setReferenceImageUrl] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone) return;

    setIsSubmitting(true);
    try {
      await submitCustomOrder({
        customerName,
        email,
        phone,
        category,
        preferredPurity,
        targetWeightGrams,
        budgetUSD,
        description,
        referenceImageUrl
      });
      onSuccess(`Your bespoke order request for a custom ${category} piece in ${preferredPurity} has been submitted! Our Master CAD Goldsmith will reach out shortly.`);
      setCustomerName('');
      setEmail('');
      setPhone('');
      setDescription('');
      setReferenceImageUrl('');
    } catch (err) {
      console.error('Custom order error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-20 px-4 sm:px-6 bg-[#F9F9F9] min-h-screen text-[#111111]">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Banner */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-[#111111] text-xs font-mono font-bold uppercase shadow-xs">
            <Hammer className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Parth Diamond Bespoke Atelier</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-light text-[#111111] tracking-tight">
            Bespoke Jewellery Design Studio
          </h1>
          <p className="max-w-xl mx-auto text-gray-500 text-xs sm:text-sm font-light">
            Commission a one-of-a-kind gold masterpiece. From family heraldry signets to royal bridal suites, brought to life through 3D CAD modeling and hand sculpting.
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="p-8 sm:p-12 rounded-3xl bg-white border border-gray-200 space-y-8 shadow-xl">
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-medium text-[#111111] flex items-center gap-2 border-b border-gray-100 pb-3">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
              <span>1. Client Contact Details</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lord Alexander Vance"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="parthdiamond201@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 9723042435"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-serif font-medium text-[#111111] flex items-center gap-2 border-b border-gray-100 pb-3">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <span>2. Piece Specifications & Gold Grade</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Bridal Collections">Bridal Suite / Choker</option>
                  <option value="Necklaces">Necklace / Temple Piece</option>
                  <option value="Rings">Ring / Signet</option>
                  <option value="Bangles">Bangles / Kadas Pair</option>
                  <option value="Chains">Chain / Sovereign</option>
                  <option value="Custom Jewellery">Custom Family Medallion</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Preferred Gold Purity
                </label>
                <select
                  value={preferredPurity}
                  onChange={(e) => setPreferredPurity(e.target.value as GoldPurity)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="24K (999)">24K (999 Pure Bullion)</option>
                  <option value="22K (916)">22K (916 Hallmarked Gold)</option>
                  <option value="18K (750)">18K (750 Diamond Setting)</option>
                  <option value="14K (585)">14K (585 Solid Gold)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Target Weight ({targetWeightGrams}g)
                </label>
                <input
                  type="number"
                  min="5"
                  max="500"
                  value={targetWeightGrams}
                  onChange={(e) => setTargetWeightGrams(Number(e.target.value))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Estimated Budget ($)
                </label>
                <input
                  type="number"
                  min="1000"
                  step="500"
                  value={budgetUSD}
                  onChange={(e) => setBudgetUSD(Number(e.target.value))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Design Vision & Motif Details
              </label>
              <textarea
                rows={4}
                placeholder="Describe your design vision, gemstone preferences (e.g., emerald drops, polki diamonds), or engraving text..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Reference Image URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://example.com/reference-sketch.jpg"
                value={referenceImageUrl}
                onChange={(e) => setReferenceImageUrl(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-full bg-[#111111] text-white hover:bg-[#D4AF37] font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-50"
          >
            <Send className="w-4 h-4 text-[#D4AF37]" />
            <span>{isSubmitting ? 'Submitting CAD Commission...' : 'Submit Custom Order Commission'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
