import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: 'Duchess Charlotte von Bern',
      title: 'Monaco High Society Client',
      quote: 'Parth Diamond created our daughter’s bespoke 22K bridal suite. The filigree detail, weight distribution, and BIS hallmark laser purity were beyond flawless.',
      rating: 5,
      location: 'Monte Carlo, Monaco'
    },
    {
      id: 2,
      name: 'Rajeshwar & Sunita Singhania',
      title: 'Heritage Collector Since 1995',
      quote: 'We have collected fine diamonds and gold from London to Mumbai for 30 years. Parth Diamond’s diamond setting precision and purity stands unmatched.',
      rating: 5,
      location: 'London & New Delhi'
    },
    {
      id: 3,
      name: 'Ethan & Sarah Al-Maktoum',
      title: 'Private Custom Client',
      quote: 'The 3D CAD process was seamless. Seeing our family crest rendered into a heavy 22K gold medallion with brilliant diamonds was an extraordinary experience.',
      rating: 5,
      location: 'Dubai, UAE'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const current = reviews[currentIndex];

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#F9F9F9] relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-8 text-center relative z-10">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#D4AF37]"></span>
            <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
              Client Testimonials
            </span>
            <span className="h-[1px] w-10 bg-[#D4AF37]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light text-[#111111] tracking-tight leading-tight">
            Trusted by Connoisseurs Worldwide
          </h2>
        </div>

        {/* Carousel Box */}
        <div className="relative p-8 sm:p-14 rounded-3xl bg-white border border-gray-200 shadow-xl">
          <Quote className="w-10 h-10 text-[#D4AF37]/30 mx-auto mb-4" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                ))}
              </div>

              <p className="text-lg sm:text-2xl font-serif italic text-[#111111] max-w-2xl mx-auto leading-relaxed font-light">
                "{current.quote}"
              </p>

              <div>
                <h4 className="font-serif font-medium text-lg text-[#111111]">{current.name}</h4>
                <p className="text-[11px] text-[#D4AF37] font-mono uppercase tracking-wider mt-1">{current.title} • {current.location}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
            <button
              onClick={prevReview}
              className="p-3 rounded-full border border-gray-200 hover:border-[#111111] text-gray-500 hover:text-[#111111] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'bg-[#111111] w-6' : 'bg-gray-200 w-2'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="p-3 rounded-full border border-gray-200 hover:border-[#111111] text-gray-500 hover:text-[#111111] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
