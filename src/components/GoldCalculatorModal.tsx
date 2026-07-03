import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoldRates, GoldPurity } from '../types';
import { X, Calculator, ShieldCheck, Sparkles, ArrowRight, Info } from 'lucide-react';

interface GoldCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  rates: GoldRates | null;
  onRequestQuote: (calcDetails: string) => void;
}

export const GoldCalculatorModal: React.FC<GoldCalculatorModalProps> = ({
  isOpen,
  onClose,
  rates,
  onRequestQuote
}) => {
  const [purity, setPurity] = useState<GoldPurity>('22K (916)');
  const [weightGrams, setWeightGrams] = useState<number>(20);
  const [makingChargePercent, setMakingChargePercent] = useState<number>(10);
  const [gemstoneValue, setGemstoneValue] = useState<number>(0);
  const [currency, setCurrency] = useState<'EUR' | 'INR' | 'USD'>('EUR');

  // Multipliers relative to USD rate
  const currencySymbol = currency === 'EUR' ? '€' : currency === 'INR' ? '₹' : '$';
  const currencyMultiplier = currency === 'EUR' ? 0.92 : currency === 'INR' ? 83.5 : 1;

  // Rate per gram based on purity
  const getRatePerGram = (): number => {
    if (!rates) return 75.60 * currencyMultiplier;
    let baseUsd = 75.60;
    switch (purity) {
      case '24K (999)':
        baseUsd = rates.rate24KPerGram;
        break;
      case '22K (916)':
        baseUsd = rates.rate22KPerGram;
        break;
      case '18K (750)':
        baseUsd = rates.rate18KPerGram;
        break;
      case '14K (585)':
        baseUsd = rates.rate18KPerGram * 0.78;
        break;
      default:
        baseUsd = rates.rate22KPerGram;
        break;
    }
    return baseUsd * currencyMultiplier;
  };

  const spotRate = getRatePerGram();
  const rawGoldValue = spotRate * weightGrams;
  const makingCharges = rawGoldValue * (makingChargePercent / 100);
  const totalEstimatedPrice = rawGoldValue + makingCharges + gemstoneValue;

  const handleApplyQuote = () => {
    const summary = `${weightGrams}g ${purity} Gold Piece (${currencySymbol}${spotRate.toFixed(2)}/g, Making: ${makingChargePercent}%, Gemstones: ${currencySymbol}${gemstoneValue}) - Est Total: ${currencySymbol}${totalEstimatedPrice.toFixed(2)} [Worldwide Direct Export]`;
    onRequestQuote(summary);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="gold-calculator-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 text-[#111111] shadow-2xl overflow-hidden"
          >
          {/* Subtle gold glow accent */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gray-50 border border-gray-200 text-[#D4AF37]">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-medium text-[#111111]">Live Gold Valuation Calculator</h3>
                <p className="text-xs text-gray-500 font-light">Estimate transparent pricing based on real-time gold market spot rates</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-[#111111] p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Calculator Inputs */}
          <div className="mt-6 space-y-5">
            {/* Currency Selector */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Select Display Currency
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['EUR', 'INR', 'USD'] as const).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold cursor-pointer transition-all flex items-center justify-center gap-1 ${
                      currency === curr
                        ? 'bg-[#111111] text-[#D4AF37] border-[#111111] shadow-md'
                        : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-[#111111]'
                    }`}
                  >
                    <span>{curr === 'EUR' ? '💶 EUR (€)' : curr === 'INR' ? '🇮🇳 INR (₹)' : '💵 USD ($)'}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Purity Selection */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                Select Gold Purity (Karat)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['24K (999)', '22K (916)', '18K (750)', '14K (585)'] as GoldPurity[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => setPurity(k)}
                    className={`py-2.5 px-3 rounded-full border text-xs font-semibold cursor-pointer transition-all ${
                      purity === k
                        ? 'bg-[#111111] text-white border-[#111111] shadow-md font-bold'
                        : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-[#111111]'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            {/* Weight Input */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <label className="font-bold text-[10px] uppercase tracking-widest text-gray-500">
                  Jewellery Weight (Grams)
                </label>
                <span className="text-[#D4AF37] font-mono font-bold text-sm">{weightGrams} g</span>
              </div>
              <input
                type="range"
                min="1"
                max="150"
                step="0.5"
                value={weightGrams}
                onChange={(e) => setWeightGrams(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
                <span>1 gram</span>
                <span>50 grams</span>
                <span>150 grams</span>
              </div>
            </div>

            {/* Making Charge & Gemstones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                  Making / Crafting Charge (%)
                </label>
                <input
                  type="number"
                  min="3"
                  max="30"
                  value={makingChargePercent}
                  onChange={(e) => setMakingChargePercent(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37] font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                  Gemstone / Diamond Value ({currencySymbol})
                </label>
                <input
                  type="number"
                  min="0"
                  value={gemstoneValue}
                  onChange={(e) => setGemstoneValue(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37] font-mono"
                />
              </div>
            </div>

            {/* Price Breakdown Box */}
            <div className="bg-[#F9F9F9] border border-gray-200 rounded-2xl p-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Gold Spot Rate ({purity}):</span>
                <span className="text-[#111111] font-semibold">{currencySymbol}{spotRate.toFixed(2)} / gram</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Pure Gold Value ({weightGrams}g):</span>
                <span className="text-[#111111] font-semibold">{currencySymbol}{rawGoldValue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Artisan Making Charge ({makingChargePercent}%):</span>
                <span className="text-[#111111] font-semibold">{currencySymbol}{makingCharges.toFixed(2)}</span>
              </div>
              {gemstoneValue > 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>Gemstone & Diamond Setting:</span>
                  <span className="text-[#111111] font-semibold">{currencySymbol}{gemstoneValue.toFixed(2)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-gray-200 flex justify-between items-center text-sm">
                <span className="font-serif font-medium text-[#111111]">Estimated Total Value ({currency}):</span>
                <span className="text-xl font-bold text-[#111111] font-mono">
                  {currencySymbol}{totalEstimatedPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <p className="flex items-center gap-1.5 text-[11px] text-gray-500 font-light">
              <Info className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              Direct export from India to anywhere worldwide includes 100% BIS Hallmarking certificate, international customs documentation, and insured armored courier packaging.
            </p>
          </div>

          {/* Footer Actions */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-3">
            <button
              onClick={handleApplyQuote}
              className="flex-1 py-3.5 px-4 rounded-full bg-[#111111] text-white hover:bg-[#D4AF37] font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
            <button
              onClick={onClose}
              className="py-3.5 px-6 rounded-full border border-gray-200 hover:bg-gray-100 text-[#111111] text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
