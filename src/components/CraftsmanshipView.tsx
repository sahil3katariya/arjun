import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, Award, Flame, Hammer, Gem, Cpu, Compass, 
  ChevronDown, HelpCircle, Sparkles, CheckCircle2, ChevronRight, Check
} from 'lucide-react';

export const CraftsmanshipView: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Ethical Gold Sourcing',
      icon: Compass,
      summary: 'Raw 24K pure bullion gold is sourced exclusively from certified LBMA refineries and refined to 99.99% purity.',
      detail: 'Each gold bar undergoes spectrographic x-ray fluorescence testing before entering our melting crucibles.'
    },
    {
      num: '02',
      title: '3D CAD Architectural Design',
      icon: Cpu,
      summary: 'Master CAD engineers transform creative sketches into high-precision 3D geometric models.',
      detail: 'Micron-level tolerances ensure seamless weight distribution and structural integrity for generations.'
    },
    {
      num: '03',
      title: 'High-Detail Wax Casting',
      icon: Flame,
      summary: 'Precision 3D wax printers print the piece in high-resolution wax for lost-wax vacuum casting.',
      detail: 'The wax model is encased in ceramic slurry and burned out, leaving a pristine hollow cavity for liquid gold.'
    },
    {
      num: '04',
      title: '22K/18K Gold Alloy Casting',
      icon: Hammer,
      summary: 'Molten gold alloyed with copper and silver is poured at 1,064°C in inert argon induction furnaces.',
      detail: 'Centrifugal force drives the liquid gold into every microscopic filigree groove without air bubbles.'
    },
    {
      num: '05',
      title: 'Hand Carving & Gem Setting',
      icon: Gem,
      summary: 'Master artisans micro-pave diamonds and hand-engrave traditional Nakshi patterns.',
      detail: 'Microscopic prongs are hand-beaded around each diamond to lock precious gemstones permanently.'
    },
    {
      num: '06',
      title: 'BIS Laser Hallmarking & Delivery',
      icon: ShieldCheck,
      summary: 'Sent to government assay centers for official BIS laser etching of purity credentials & packaging.',
      detail: 'Stamps 916 / 750 purity logo alongside unique HUID tracking code for 100% authenticity.'
    }
  ];

  const faqs = [
    {
      q: 'What does BIS Hallmarking 916 and 999 signify?',
      a: 'BIS Hallmark is the official government purity certification. "916" indicates 22-karat gold containing 91.6% pure gold, while "999" indicates 24-karat pure gold containing 99.9% fine gold. Every Parth Diamond piece carries a laser-etched BIS logo alongside a unique HUID tracking code.'
    },
    {
      q: 'How are Parth Diamond custom CAD orders designed?',
      a: 'Our master CAD goldsmiths translate hand sketches into 3D render blueprints with micron-level structural accuracy. Clients receive interactive 3D digital renderings prior to wax printing and induction gold casting.'
    },
    {
      q: 'What is Parth Diamond’s lifetime exchange policy?',
      a: 'We offer a 100% gold rate market value exchange policy on all hallmarked gold pieces purchased from our salons. You can upgrade or re-design your heirloom at any point in the future based on live gold market rates.'
    },
    {
      q: 'How should I clean and maintain fine 22K gold jewellery?',
      a: 'Store individual gold items in lined velvet compartments to prevent scratching. Gently wash with lukewarm soapy water and a soft-bristled brush, then pat dry with a lint-free microfiber cloth. Complimentary annual ultrasonic cleaning is available at all flagships.'
    }
  ];

  return (
    <div className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F9F9F9] text-[#111111] min-h-screen">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Banner */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4AF37]"></span>
            <span className="text-[11px] font-mono font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
              Haute Manufacturing Whitepaper
            </span>
            <span className="h-[1px] w-8 bg-[#D4AF37]"></span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-light text-[#111111] tracking-tight">
            Artisanal Mastery & Diamond Purity
          </h1>
          <p className="max-w-2xl mx-auto text-gray-500 text-sm sm:text-base font-light leading-relaxed">
            Where timeless diamond artistry since 1995 meets modern 3D CAD engineering and government certified BIS hallmarking.
          </p>
        </div>

        {/* ARTISAN MANUFACTURING SECTION */}
        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-gray-200/80 shadow-xl space-y-8">
          <div className="space-y-2 border-b border-gray-100 pb-6">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4AF37]"></span>
              <span className="text-[11px] font-mono font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
                Artisan Manufacturing
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#111111] tracking-tight">
              The Journey of Gold Creation
            </h2>
            <p className="max-w-xl text-gray-500 text-xs sm:text-sm font-light">
              Discover the meticulous 6-phase journey transforming raw 24K bullion into certified haute joaillerie.
            </p>
          </div>

          {/* Interactive Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Steps Navigation Column */}
            <div className="space-y-3 lg:col-span-1">
              {steps.map((step, idx) => {
                const IconComp = step.icon;
                const isSelected = activeStepIndex === idx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`p-3.5 sm:p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-white border-[#111111] text-[#111111] shadow-md'
                        : 'bg-gray-50/70 border-gray-200 text-gray-500 hover:border-gray-300 hover:text-[#111111]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-bold ${isSelected ? 'text-[#D4AF37]' : 'text-gray-400'}`}>
                        {step.num}
                      </span>
                      <IconComp className={`w-4 h-4 ${isSelected ? 'text-[#D4AF37]' : 'text-gray-400'}`} />
                      <h4 className="text-xs font-serif font-medium">{step.title}</h4>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-[#D4AF37]' : 'text-gray-400'}`} />
                  </div>
                );
              })}
            </div>

            {/* Active Step Showcase Column */}
            <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-gray-50/50 border border-gray-200 space-y-6 relative overflow-hidden shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-200/80 pb-5">
                <div className="flex items-center gap-4">
                  <span className="text-3xl sm:text-4xl font-serif font-light text-[#111111]">
                    {steps[activeStepIndex].num}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-serif font-medium text-[#111111]">
                      {steps[activeStepIndex].title}
                    </h3>
                    <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Stage {activeStepIndex + 1} of 6</span>
                  </div>
                </div>

                <div className="p-3 rounded-full bg-white border border-gray-200 text-[#D4AF37] shadow-xs">
                  {(() => {
                    const ActiveStepIcon = steps[activeStepIndex].icon;
                    return <ActiveStepIcon className="w-5 h-5" />;
                  })()}
                </div>
              </div>

              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-sans font-light">
                {steps[activeStepIndex].summary}
              </p>

              <div className="p-4 rounded-2xl bg-white border border-gray-200 text-xs text-gray-700 font-sans space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#111111] font-semibold">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span className="uppercase text-[10px] tracking-widest">Technical Precision Note:</span>
                </div>
                <p className="text-gray-500 font-light leading-relaxed">{steps[activeStepIndex].detail}</p>
              </div>

              <div className="pt-1 flex items-center justify-between text-xs text-gray-500 font-sans">
                <span className="flex items-center gap-1.5 text-emerald-600 font-medium text-[11px]">
                  <Check className="w-4 h-4 text-emerald-600" /> Guaranteed Quality Assured
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Process Hero Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-gray-200 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-gray-50 text-[#D4AF37] border border-gray-200 flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-medium text-[#111111]">
              Micro-Precision 3D CAD Studio
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              Every creation begins with high-precision computer-aided design, allowing complex filigree, balanced prongs, and ergonomic weight distribution before liquid gold is poured into ceramic molds.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-gray-200 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-gray-50 text-[#D4AF37] border border-gray-200 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-medium text-[#111111]">
              100% BIS Hallmarking & HUID
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              Assay laboratory certified. Every gold necklace, chain, ring, and bangle bears laser-engraved 916 or 999 purity credentials along with an immutable government digital identification code.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#111111]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-gray-500 font-light">Everything you need to know about gold purity, hallmark codes, and care.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-gray-200 overflow-hidden transition-all shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-serif font-medium text-sm text-[#111111] flex items-center justify-between cursor-pointer hover:bg-gray-50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#D4AF37] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-gray-500 font-sans leading-relaxed border-t border-gray-100 pt-3 font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
