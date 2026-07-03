import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Compass, Cpu, Flame, Hammer, Gem, Sparkles, ShieldCheck, Gift, 
  ChevronRight, ArrowRight, Play, Check 
} from 'lucide-react';

interface ProcessPreviewSectionProps {
  onLearnMoreClick: () => void;
}

export const ProcessPreviewSection: React.FC<ProcessPreviewSectionProps> = ({ onLearnMoreClick }) => {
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

  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#F9F9F9] border-y border-gray-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4AF37]"></span>
              <span className="text-[11px] font-mono font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
                Artisan Manufacturing
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#111111] tracking-tight">
              The Journey of Gold Creation
            </h2>
            <p className="max-w-xl text-gray-500 text-xs sm:text-sm font-light">
              Discover the meticulous 6-phase journey transforming raw 24K bullion into certified haute joaillerie.
            </p>
          </div>

          <button
            onClick={onLearnMoreClick}
            className="self-start md:self-auto py-3.5 px-7 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white text-[11px] font-bold uppercase tracking-widest flex items-center gap-2.5 transition-all cursor-pointer shadow-md"
          >
            <span>Explore Craftsmanship</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>

        {/* Interactive Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Steps Navigation Column */}
          <div className="space-y-3 lg:col-span-1">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isSelected = activeStepIndex === idx;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-white border-[#111111] text-[#111111] shadow-md'
                      : 'bg-white/60 border-gray-200 text-gray-500 hover:border-gray-300 hover:text-[#111111]'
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
          <div className="lg:col-span-2 p-8 rounded-3xl bg-white border border-gray-200 space-y-6 relative overflow-hidden shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-serif font-light text-[#111111]">
                  {steps[activeStepIndex].num}
                </span>
                <div>
                  <h3 className="text-xl font-serif font-medium text-[#111111]">
                    {steps[activeStepIndex].title}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Stage {activeStepIndex + 1} of 6</span>
                </div>
              </div>

              <div className="p-3.5 rounded-full bg-gray-50 border border-gray-200 text-[#D4AF37]">
                {(() => {
                  const ActiveStepIcon = steps[activeStepIndex].icon;
                  return <ActiveStepIcon className="w-6 h-6" />;
                })()}
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed font-sans font-light">
              {steps[activeStepIndex].summary}
            </p>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-gray-700 font-sans space-y-2">
              <div className="flex items-center gap-2 text-[#111111] font-semibold">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="uppercase text-[10px] tracking-widest">Technical Precision Note:</span>
              </div>
              <p className="text-gray-500 font-light leading-relaxed">{steps[activeStepIndex].detail}</p>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-gray-500 font-sans">
              <span className="flex items-center gap-1.5 text-emerald-600 font-medium text-[11px]">
                <Check className="w-4 h-4 text-emerald-600" /> Guaranteed Quality Assured
              </span>
              <button
                onClick={onLearnMoreClick}
                className="text-[#111111] font-bold hover:text-[#D4AF37] cursor-pointer flex items-center gap-1 text-[11px] uppercase tracking-wider transition-colors"
              >
                <span>Read Full Whitepaper</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
