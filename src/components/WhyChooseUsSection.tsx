import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Gem, Hammer, Sparkles, RefreshCw, Truck, Globe, Award } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const pillars = [
    {
      icon: Award,
      title: 'Founder Mahipatbhai Nakum Vision',
      description: '30+ years of legendary Gujarati goldsmith heritage and diamond cutting mastery, offering authentic Indian 22K gold filigree and certified diamonds directly to clients worldwide.'
    },
    {
      icon: Globe,
      title: 'Worldwide Direct Export',
      description: 'Streamlined global trade pipeline from Surat/Gujarat, India to Europe, USA, UAE, UK, and clients worldwide with international customs clearance and insured transit.'
    },
    {
      icon: ShieldCheck,
      title: '100% BIS Hallmarked Gold',
      description: 'Every gold necklace, bangle, and ring carries laser-etched BIS Hallmark 916 and 999 purity credentials with official assay laboratory certification.'
    },
    {
      icon: Hammer,
      title: 'Centennial Master Craftsmanship',
      description: 'Hand-sculpted by master goldsmiths utilizing centuries-old filigree, nakshi carving, and meenakari enameling techniques combined with modern 3D CAD.'
    },
    {
      icon: Gem,
      title: 'Conflict-Free VVS Diamonds',
      description: 'Ethically sourced VVS/EF natural diamonds, Zambian emeralds, and South Sea pearls vetted to international GIA/IGI & Kimberley Process standards.'
    },
    {
      icon: Truck,
      title: 'Armored Insured Express Shipping',
      description: 'Discreet, tamper-evident armored express courier delivery from India directly to your doorstep anywhere in the world with full transit insurance policy.'
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#111111] text-white relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#D4AF37]"></span>
            <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
              The Parth Diamond Standard
            </span>
            <span className="h-[1px] w-10 bg-[#D4AF37]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light text-white tracking-tight leading-tight">
            Why Discerning Clients Choose Parth Diamond
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            Elegance is not merely designed; it is engineered with uncompromising diamond precision, 30+ years of heritage since 1995, and total transparency.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 transition-all group shadow-xl"
              >
                <div className="w-14 h-14 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-[#D4AF37] group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all mb-6">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="font-serif text-lg font-medium text-white mb-2.5 group-hover:text-[#D4AF37] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
