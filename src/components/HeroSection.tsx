import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Crown, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onAppointmentClick: () => void;
  onCalculatorClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onAppointmentClick,
  onCalculatorClick
}) => {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-between overflow-hidden bg-[#F9F9F9] text-[#111111] pt-12 pb-16 px-4 sm:px-6">
      {/* Subtle Luxury Ambient Glow & Pattern */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none mix-blend-multiply">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2000&q=90"
          alt="Luxury Gold Jewellery Craftsmanship"
          className="w-full h-full object-cover object-center filter grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F9F9F9]/80 via-[#F9F9F9]/90 to-[#F9F9F9]" />
      </div>

      {/* Floating Ambient Radial Blur Highlights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto my-auto text-center space-y-8 pt-8">
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl font-serif font-light tracking-tight text-[#111111] leading-[1.04]"
        >
          Crafting Timeless <br />
          <span className="italic font-serif font-normal text-[#111111] underline decoration-[#D4AF37]/50 decoration-1 underline-offset-8">
            Diamond & Gold Fine Jewels
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-600 text-base sm:text-lg leading-relaxed font-sans font-light"
        >
          Indian heritage masterworks, 100% BIS hallmarked 22K/24K gold, and GIA/IGI certified natural diamonds—handcrafted under founder <strong className="text-[#111111] font-medium">Mahipatbhai Nakum</strong> in India and exported directly to clients worldwide with insured armored courier transit & customs compliance.
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pt-2 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={onExploreClick}
            className="bg-[#111111] text-white px-9 py-4 rounded-full text-[11px] uppercase tracking-widest font-bold hover:bg-[#D4AF37] hover:text-white transition-all cursor-pointer shadow-xl flex items-center gap-3 group"
          >
            <span>Explore Our Collections</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onAppointmentClick}
            className="group flex items-center gap-3 text-[11px] uppercase tracking-widest font-bold text-[#111111] border border-gray-300 px-7 py-4 rounded-full hover:border-[#111111] hover:bg-white transition-all cursor-pointer shadow-xs"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Book Private Salon Viewing</span>
          </button>
        </motion.div>

        {/* Heritage Eyebrow Tag - Shifted to Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-4 inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] text-white text-[10px] font-mono tracking-widest uppercase font-bold shadow-sm">
            <span>🌍 Worldwide Direct Luxury Export House</span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
            Founder: Mahipatbhai Nakum • Fine Jewellery Since 1995
          </span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 mt-10 text-gray-400 hover:text-[#111111] cursor-pointer transition-colors" onClick={onExploreClick}>
        <span className="text-[10px] font-mono tracking-widest uppercase font-semibold">Scroll To Explore</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#D4AF37]" />
      </div>
    </section>
  );
};
