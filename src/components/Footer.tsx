import React, { useState } from 'react';
import { Crown, Mail, MapPin, Phone, ShieldCheck, Instagram, Facebook, Youtube, Linkedin, Send, Eye, EyeOff, Monitor } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenCalculator: () => void;
  onOpenAdmin: () => void;
  isClientViewMode?: boolean;
  onToggleClientView?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  setActiveTab, 
  onOpenCalculator, 
  onOpenAdmin,
  isClientViewMode = false,
  onToggleClientView
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#111111] text-gray-400 border-t border-gray-800 text-xs font-sans relative">
      {/* Top Gold Accent Line */}
      <div className="h-[2px] bg-[#D4AF37]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-black border border-[#D4AF37]/60 flex items-center justify-center shrink-0 shadow-md">
                <img 
                  src="/parth_diamond_logo.jpg" 
                  alt="Parth Diamond Logo" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-serif text-xl font-light tracking-[0.2em] text-white uppercase border-b border-[#D4AF37] pb-0.5">
                PARTH DIAMOND
              </span>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm font-light">
              Founded by master artisan <strong className="text-white font-medium">Mahipatbhai Nakum</strong>, Parth Diamond is an Indian heritage fine jewellery house exporting 100% hallmarked 22K/18K gold and GIA certified diamonds directly from India to clients worldwide.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-[#D4AF37] font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>🌍 Worldwide Export • BIS & International Certified Compliance</span>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-widest font-bold text-white block mb-2">
                Join the Parth Diamond Privé Journal
              </span>
              {isSubscribed ? (
                <div className="p-3 rounded-full bg-white/5 border border-[#D4AF37]/40 text-[#D4AF37] font-mono text-xs">
                  ✨ Welcome to the Private Collectors List.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter private email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] flex-1"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#D4AF37] text-[#111111] font-bold text-[10px] uppercase tracking-widest hover:bg-white transition-all cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="font-serif font-light text-white uppercase tracking-[0.2em] text-xs">
              Our Collections
            </h4>
            <ul className="space-y-2 text-[11px]">
              {['Necklaces', 'Chains', 'Rings', 'Earrings', 'Bangles', 'Bridal Collections', 'Coins'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => setActiveTab('products')}
                    className="text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique Locations */}
          <div className="space-y-3">
            <h4 className="font-serif font-light text-white uppercase tracking-[0.2em] text-xs">
              Direct Contact
            </h4>
            <div className="space-y-3 font-sans text-[11px] text-gray-400 font-light">
              <div>
                <strong className="text-white block font-serif font-normal">Phone & WhatsApp:</strong>
                <p className="text-gray-300 font-mono">+91 9723042435</p>
                <p className="text-gray-300 font-mono">+49 15567 364807</p>
              </div>
              <div>
                <strong className="text-white block font-serif font-normal">Direct Email:</strong>
                <p className="text-gray-300 font-mono">parthdiamond201@gmail.com</p>
                <p className="text-gray-300 font-mono">parthdiamondatelier@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Business Hours & Admin */}
          <div className="space-y-3">
            <h4 className="font-serif font-light text-white uppercase tracking-[0.2em] text-xs">
              Boutique Hours
            </h4>
            <div className="space-y-1.5 font-sans text-[11px] text-gray-400 font-light">
              <p><strong className="text-white font-normal">Mon – Sat:</strong> 10:00 AM – 7:30 PM</p>
              <p><strong className="text-white font-normal">Sunday:</strong> Private Appointment Only</p>
              <p className="pt-2 text-[#D4AF37] font-mono">WhatsApp: +49 15567 364807</p>
            </div>

            <div className="pt-4 space-y-2 text-[11px] uppercase tracking-wider font-semibold">
              <button
                onClick={onOpenCalculator}
                className="block text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                Live Gold Rate Valuation
              </button>
              <button
                onClick={onOpenAdmin}
                className="block text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer pt-1"
                title="Admin Management Portal Login"
              >
                Admin Management Portal
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Socials, Copyright & Hidden Client View Trigger */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] font-mono text-gray-500">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <span>© {new Date().getFullYear()} PARTH DIAMOND Fine Jewellery. All Rights Reserved.</span>
            
            {/* Hidden Client View Presentation Mode Trigger */}
            {onToggleClientView && (
              <button
                onClick={onToggleClientView}
                className={`flex items-center gap-1.5 transition-all cursor-pointer font-mono text-[9px] tracking-widest uppercase py-1 px-2.5 rounded-full border ${
                  isClientViewMode
                    ? 'border-[#D4AF37]/50 text-[#D4AF37] bg-[#D4AF37]/10'
                    : 'border-transparent text-gray-600 hover:text-gray-400 hover:bg-white/5'
                }`}
                title="Toggle Client Presentation Mode (Hides admin links & technical controls for clean showcase)"
              >
                <Monitor className={`w-3 h-3 ${isClientViewMode ? 'text-[#D4AF37]' : 'text-gray-600'}`} />
                <span>{isClientViewMode ? 'Client View Mode Active' : 'Client View Mode'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Youtube className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
