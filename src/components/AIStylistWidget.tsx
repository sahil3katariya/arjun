import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product, AIStylingRecommendation } from '../types';
import { getAIStylingAdvice } from '../services/api';
import { Sparkles, Bot, ArrowRight, Heart, Eye, RefreshCw, Crown } from 'lucide-react';

interface AIStylistWidgetProps {
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onInquireProduct: (product: Product) => void;
}

export const AIStylistWidget: React.FC<AIStylistWidgetProps> = ({
  allProducts,
  onSelectProduct,
  onInquireProduct
}) => {
  const [occasion, setOccasion] = useState('Royal Gala');
  const [recipient, setRecipient] = useState('Self');
  const [stylePreference, setStylePreference] = useState('Royal Heritage Gold');
  const [budgetUSD, setBudgetUSD] = useState<number>(5000);

  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIStylingRecommendation | null>(null);

  const handleConsultAI = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await getAIStylingAdvice({
        occasion,
        recipient,
        stylePreference,
        budgetUSD
      });
      setRecommendation(res);
    } catch (err) {
      console.error('AI Concierge error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const recommendedProducts = recommendation
    ? allProducts.filter(p => recommendation.recommendedItemIds.includes(p.id))
    : [];

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#F9F9F9] border-y border-gray-200 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-10 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-[#111111] text-xs font-mono font-bold uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>AI Powered Concierge</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#111111] tracking-tight">
            Find Your Signature Gold Piece
          </h2>
          <p className="max-w-lg mx-auto text-gray-500 text-xs sm:text-sm font-light">
            Input your celebration occasion and style parameters. Our Gemini AI stylist matches you with ideal certified gold creations.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleConsultAI} className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 space-y-6 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Occasion / Event
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Royal Gala">Royal Gala & Evening</option>
                <option value="Bridal Wedding">Bridal Wedding Suite</option>
                <option value="Anniversary Gift">Anniversary Milestone</option>
                <option value="Daily Luxury">Daily Luxury Wear</option>
                <option value="Gold Investment">Pure Bullion Investment</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Recipient
              </label>
              <select
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Self">Self (Personal Collection)</option>
                <option value="Bride">Bride / Groom</option>
                <option value="Partner">Spouse / Partner</option>
                <option value="Mother">Mother / Matriarch</option>
                <option value="Corporate">Corporate / Heirloom Gift</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Aesthetic Style
              </label>
              <select
                value={stylePreference}
                onChange={(e) => setStylePreference(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Royal Heritage Gold">Royal Temple & Filigree</option>
                <option value="Minimalist Contemporary">Minimalist Solid Gold</option>
                <option value="Solitaire Diamond Accents">Diamond & Gem Accents</option>
                <option value="Bold Statement Piece">Heavy Statement Kada/Haar</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Target Budget ($)
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={budgetUSD}
                onChange={(e) => setBudgetUSD(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-3 text-xs text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-6 rounded-full bg-[#111111] text-white hover:bg-[#D4AF37] font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-lg disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-[#D4AF37]" />
                <span>Consulting Gemini AI Stylist...</span>
              </>
            ) : (
              <>
                <Bot className="w-4 h-4 text-[#D4AF37]" />
                <span>Generate Personal Haute Recommendation</span>
              </>
            )}
          </button>
        </form>

        {/* AI Results Showcase */}
        {recommendation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 space-y-6 shadow-xl"
          >
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-gray-50 text-[#D4AF37] border border-gray-200 shrink-0">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#D4AF37] uppercase font-bold tracking-widest block">
                  Haute Stylist Recommendation
                </span>
                <h3 className="text-xl font-serif font-medium text-[#111111]">
                  {recommendation.matchingOccasion}
                </h3>
              </div>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed font-serif italic border-l-2 border-[#D4AF37] pl-4 py-1">
              "{recommendation.stylingAdvice}"
            </p>

            {recommendation.careTips && (
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs text-gray-600 font-sans">
                <strong className="text-[#111111] font-bold uppercase text-[10px] tracking-wider block mb-1">Care & Maintenance Advice:</strong>
                <p className="font-light">{recommendation.careTips}</p>
              </div>
            )}

            {/* Recommended Products Grid */}
            {recommendedProducts.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-[10px] font-mono uppercase font-bold tracking-wider text-gray-500">
                  Curated Matching Pieces:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {recommendedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-2xl bg-[#F9F9F9] border border-gray-200 hover:border-[#111111] transition-all flex flex-col justify-between"
                    >
                      <img
                        src={p.images[0] || ''}
                        alt=""
                        className="w-full aspect-square rounded-xl object-cover bg-white mb-3 cursor-pointer"
                        onClick={() => onSelectProduct(p)}
                      />
                      <div>
                        <span className="text-[10px] font-mono text-[#D4AF37] uppercase">{p.purity} • {p.weightGrams}g</span>
                        <h5 className="text-xs font-serif font-medium text-[#111111] line-clamp-1">{p.name}</h5>
                        <div className="text-xs font-bold text-[#111111] font-mono my-1">${p.price.toLocaleString()}</div>
                      </div>
                      <button
                        onClick={() => onInquireProduct(p)}
                        className="w-full mt-3 py-2 px-3 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                      >
                        Inquire Piece
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};
