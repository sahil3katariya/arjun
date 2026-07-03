import React from 'react';
import { GoldRates } from '../types';
import { TrendingUp, ShieldCheck, Phone, Sparkles } from 'lucide-react';

interface GoldRateTickerProps {
  rates: GoldRates | null;
  onOpenCalculator: () => void;
}

export const GoldRateTicker: React.FC<GoldRateTickerProps> = ({ rates, onOpenCalculator }) => {
  const rate24K = rates?.rate24KPerGram || 82.50;
  const rate22K = rates?.rate22KPerGram || 75.60;
  
  // EUR approximation (1 USD ~ 0.92 EUR) and INR (1 USD ~ 83.5 INR)
  const eur24K = (rate24K * 0.92).toFixed(2);
  const eur22K = (rate22K * 0.92).toFixed(2);

  return (
    <div className="bg-[#111111] border-b border-gray-800 text-xs py-2 px-4 text-gray-300 relative z-40 font-sans">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: BIS Hallmark & Export Bridge */}
        <div className="flex items-center gap-2 text-gray-300 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="tracking-widest font-semibold uppercase text-[10px] text-[#D4AF37]">
            🌍 Worldwide Fine Jewellery Export House
          </span>
          <span className="hidden xl:inline text-gray-500">• Founder: Mahipatbhai Nakum</span>
        </div>

        {/* Center: Live Spot Rates in EUR & USD */}
        <div className="flex items-center gap-3 overflow-x-auto py-0.5 no-scrollbar text-[11px]">
          <div className="flex items-center gap-1.5 shrink-0 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            <span className="text-[#D4AF37] font-semibold text-[10px] uppercase tracking-wider">24K Spot:</span>
            <span className="text-white font-mono font-bold">€{eur24K}/g (${rate24K.toFixed(2)})</span>
            <TrendingUp className="w-3 h-3 text-emerald-400" />
          </div>

          <div className="flex items-center gap-1.5 shrink-0 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            <span className="text-[#D4AF37] font-semibold text-[10px] uppercase tracking-wider">22K Spot:</span>
            <span className="text-white font-mono font-bold">€{eur22K}/g (${rate22K.toFixed(2)})</span>
          </div>

          <button
            onClick={onOpenCalculator}
            className="flex items-center gap-1 shrink-0 text-[#D4AF37] hover:text-white font-semibold text-[10px] uppercase tracking-widest cursor-pointer transition-colors pl-1"
          >
            <Sparkles className="w-3 h-3" />
            <span>Worldwide Valuation Calculator</span>
          </button>
        </div>

        {/* Right: Hotline Concierge */}
        <div className="hidden lg:flex items-center gap-2 text-gray-400 text-[11px] shrink-0">
          <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Concierge: <strong className="text-white font-medium">+91 9723042435 / +49 15567 364807</strong></span>
        </div>
      </div>
    </div>
  );
};
