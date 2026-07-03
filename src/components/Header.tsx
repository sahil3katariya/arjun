import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Crown, Search, Heart, ShieldCheck, Sparkles, UserCheck, 
  Menu, X, SlidersHorizontal, ChevronRight, Phone
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenCalculator: () => void;
  onOpenAdmin: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isAdminLoggedIn: boolean;
  isClientViewMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  wishlistCount,
  onOpenWishlist,
  onOpenCalculator,
  onOpenAdmin,
  searchQuery,
  setSearchQuery,
  isAdminLoggedIn,
  isClientViewMode = false
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Our Collections' },
    { id: 'craftsmanship', label: 'Craftsmanship & Sourcing' },
    { id: 'custom', label: 'Bespoke Studio' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/80 py-2 shadow-xs'
          : 'bg-white/90 backdrop-blur-md border-b border-gray-200 py-2.5 sm:py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 cursor-pointer group shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-[#111111] border border-[#D4AF37]/50 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
            <img 
              src="/parth_diamond_logo.jpg" 
              alt="Parth Diamond Logo" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="font-cinzel text-xs sm:text-sm md:text-base font-semibold tracking-[0.18em] text-[#111111] uppercase block leading-none border-b border-[#D4AF37] pb-0.5">
              PARTH DIAMOND
            </span>
            <span className="text-[7.5px] sm:text-[8.5px] font-mono tracking-[0.22em] text-gray-400 uppercase block mt-0.5 font-medium">
              Fine Jewellery • Since 1995
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-[10px] xl:text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer relative py-1 ${
                  isActive ? 'text-[#111111]' : 'text-gray-500 hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Quick Search */}
          <div className="relative">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 rounded-full text-gray-600 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
              title="Search Collection"
            >
              <Search className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-72 sm:w-80 p-2.5 bg-white rounded-2xl border border-gray-200 shadow-2xl z-50"
                >
                  <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-200">
                    <Search className="w-4 h-4 text-[#D4AF37]" />
                    <input
                      type="text"
                      placeholder="Search gold necklaces, rings..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (activeTab !== 'products') setActiveTab('products');
                      }}
                      className="bg-transparent text-xs text-[#111111] placeholder-gray-400 focus:outline-none w-full"
                      autoFocus
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-[#111111]">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Calculator Trigger */}
          <button
            onClick={onOpenCalculator}
            className="hidden sm:flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-semibold border border-gray-300 px-3.5 py-1.5 rounded-full text-[#111111] hover:bg-[#111111] hover:text-white transition-all cursor-pointer shadow-xs"
            title="Gold Rate Valuation Calculator"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Valuation</span>
          </button>

          {/* Wishlist Trigger */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 rounded-full text-gray-600 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
            title="Saved Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#111111] text-[#D4AF37] font-bold text-[10px] rounded-full flex items-center justify-center font-mono">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Admin Dashboard / Login Button */}
          <button
            onClick={onOpenAdmin}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              isAdminLoggedIn
                ? 'bg-[#111111] border-[#111111] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#111111]'
                : 'border-gray-300 text-gray-600 hover:text-[#111111] hover:border-gray-800 hover:bg-gray-50'
            }`}
            title={isAdminLoggedIn ? "Admin Panel Active — Click to Manage" : "Admin Portal Login"}
          >
            <UserCheck className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-gray-600 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-200 bg-white px-4 py-6 space-y-4"
          >
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-xl text-[11px] uppercase tracking-widest font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                    activeTab === item.id
                      ? 'bg-gray-100 text-[#111111] font-bold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-200 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  onOpenCalculator();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-3 px-4 rounded-full bg-[#111111] text-white text-[11px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer hover:bg-[#D4AF37] transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Live Gold Rate Valuation</span>
              </button>

              <button
                onClick={() => {
                  onOpenAdmin();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-3 px-4 rounded-full border border-gray-300 bg-gray-50 text-[#111111] text-[11px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer hover:bg-[#111111] hover:text-[#D4AF37] hover:border-[#111111] transition-all"
              >
                <UserCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>{isAdminLoggedIn ? 'Admin Dashboard Active' : 'Admin Portal Login'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
