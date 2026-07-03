/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, GoldRates, ProductCategory, GoldPurity } from './types';
import { fetchProducts, fetchGoldRates, verifyAdminToken } from './services/api';

// Components
import { Header } from './components/Header';
import { GoldRateTicker } from './components/GoldRateTicker';
import { GoldCalculatorModal } from './components/GoldCalculatorModal';
import { ProductCard } from './components/ProductCard';
import { ProductCardSkeleton } from './components/ProductCardSkeleton';
import { ProductDetailModal } from './components/ProductDetailModal';

import { WishlistDrawer } from './components/WishlistDrawer';
import { InquiryModal } from './components/InquiryModal';
import { HeroSection } from './components/HeroSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AIStylistWidget } from './components/AIStylistWidget';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { CustomOrderStudio } from './components/CustomOrderStudio';
import { CraftsmanshipView } from './components/CraftsmanshipView';
import { ContactView } from './components/ContactView';
import { AdminPanel } from './components/AdminPanel';
import { ToastNotification, ToastMessage } from './components/ToastNotification';

import { 
  Filter, ArrowRight, Sparkles, PhoneCall, ArrowUp, 
  Search, SlidersHorizontal, ChevronRight, Crown 
} from 'lucide-react';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('home');

  // Products Data
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  // Gold Rates
  const [goldRates, setGoldRates] = useState<GoldRates | null>(null);

  // Admin Auth Token
  const [adminToken, setAdminToken] = useState<string | null>(localStorage.getItem('aurelia_admin_token'));
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Client View Mode (Presentation Mode for Client Demos)
  const [isClientViewMode, setIsClientViewMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('aurelia_client_view_mode') === 'true';
    } catch {
      return false;
    }
  });

  // Filters for Catalog Page
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPurity, setSelectedPurity] = useState<string>('All');
  const [selectedSort, setSelectedSort] = useState<string>('featured');
  const [priceMaxFilter, setPriceMaxFilter] = useState<number>(15000);

  // Modals & Drawers
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Active Selected Product for Detail / Inquiry
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Wishlist
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('aurelia_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Back To Top Button
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleToggleClientView = () => {
    setIsClientViewMode((prev) => {
      const nextState = !prev;
      try {
        localStorage.setItem('aurelia_client_view_mode', String(nextState));
      } catch (err) {
        console.error('Failed to save client view state:', err);
      }
      if (nextState) {
        setIsAdminPanelOpen(false);
        showToast('✨ Client Presentation Mode Active', 'success', 'Admin-related elements and management links hidden for clean showcase');
      } else {
        showToast('Client Presentation Mode Disabled', 'info', 'Admin portal and management controls restored');
      }
      return nextState;
    });
  };

  useEffect(() => {
    loadInitialData();
    checkAdminAuth();

    // Secret URL parameter check: e.g. website.com/?admin=true or website.com/#admin
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('admin') === 'true' || window.location.hash === '#admin') {
      setIsAdminPanelOpen(true);
    }

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret Admin Login trigger: Alt + A or Ctrl + Shift + A
      if ((e.altKey && e.key.toLowerCase() === 'a') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        setIsAdminPanelOpen((prev) => !prev);
      }
      // Client Presentation View trigger: Alt + C or Ctrl + Shift + C
      if ((e.altKey && e.key.toLowerCase() === 'c') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c')) {
        e.preventDefault();
        handleToggleClientView();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isClientViewMode]);

  useEffect(() => {
    try {
      localStorage.setItem('aurelia_wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Wishlist save error:', err);
    }
  }, [wishlist]);

  const loadInitialData = async () => {
    setIsLoadingProducts(true);
    try {
      const [prodsData, ratesData] = await Promise.all([
        fetchProducts(),
        fetchGoldRates()
      ]);
      setProducts(prodsData);
      setGoldRates(ratesData);
    } catch (err) {
      console.error('Failed to load initial data:', err);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const checkAdminAuth = async () => {
    if (adminToken) {
      const isValid = await verifyAdminToken(adminToken);
      setIsAdminLoggedIn(isValid);
      if (!isValid) {
        setAdminToken(null);
        localStorage.removeItem('aurelia_admin_token');
      }
    }
  };

  const showToast = (title: string, type: 'success' | 'error' | 'info' = 'success', description?: string) => {
    const newToast: ToastMessage = {
      id: Date.now().toString(),
      type,
      title,
      description
    };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showToast(`Removed "${product.name}" from Wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast(`Saved "${product.name}" to Wishlist`, 'success');
    }
  };

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailModalOpen(true);
  };

  const handleOpenInquiry = (product?: Product) => {
    setSelectedProduct(product || null);
    setIsInquiryModalOpen(true);
  };

  const handleShareProduct = (product: Product) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast(`Link for "${product.name}" copied to clipboard`, 'success');
    }
  };

  const handleAdminLoginSuccess = (token: string) => {
    setAdminToken(token);
    setIsAdminLoggedIn(true);
    localStorage.setItem('aurelia_admin_token', token);
  };

  const handleAdminLogout = () => {
    setAdminToken(null);
    setIsAdminLoggedIn(false);
    localStorage.removeItem('aurelia_admin_token');
    showToast('Admin logged out successfully', 'info');
  };

  // Filter Catalog Products
  const catalogProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesPurity = selectedPurity === 'All' || p.purity === selectedPurity;
    const matchesPrice = p.price <= priceMaxFilter;

    return matchesSearch && matchesCategory && matchesPurity && matchesPrice;
  }).sort((a, b) => {
    if (selectedSort === 'price-asc') return a.price - b.price;
    if (selectedSort === 'price-desc') return b.price - a.price;
    if (selectedSort === 'weight-desc') return b.weightGrams - a.weightGrams;
    if (selectedSort === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return 0;
  });

  const categoriesList: ProductCategory[] = [
    'Necklaces', 'Chains', 'Rings', 'Earrings', 'Bangles',
    'Bracelets', 'Pendants', 'Bridal Collections', "Men's Jewellery",
    'Kids Jewellery', 'Coins', 'Custom Jewellery'
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#111111] font-sans selection:bg-[#D4AF37]/25 selection:text-[#111111] flex flex-col justify-between">
      {/* Main Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenAdmin={() => setIsAdminPanelOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isAdminLoggedIn={isAdminLoggedIn}
        isClientViewMode={isClientViewMode}
      />

      {/* Main View Switcher */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            {/* Hero Banner */}
            <HeroSection
              onExploreClick={() => setActiveTab('products')}
              onAppointmentClick={() => handleOpenInquiry()}
              onCalculatorClick={() => setIsCalculatorOpen(true)}
            />

            {/* Category Cards Strip */}
            <section className="py-16 px-4 sm:px-6 bg-white border-y border-gray-200">
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-[1px] w-6 bg-[#D4AF37]"></span>
                      <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                        Collections Taxonomy
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#111111]">
                      Explore By Jewellery Category
                    </h2>
                  </div>

                  <button
                    onClick={() => setActiveTab('products')}
                    className="text-xs text-[#111111] font-bold uppercase tracking-wider hover:text-[#D4AF37] flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>View All Collections</span>
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {categoriesList.slice(0, 6).map((cat) => (
                    <div
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setActiveTab('products');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="p-5 rounded-2xl bg-[#F9F9F9] border border-gray-200 hover:border-[#D4AF37]/60 transition-all cursor-pointer group text-center space-y-3 hover:shadow-lg hover:-translate-y-1"
                    >
                      <div className="w-10 h-10 rounded-full bg-white text-[#111111] border border-gray-200 mx-auto flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#D4AF37] transition-colors shadow-xs">
                        <Crown className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <h4 className="text-xs font-serif font-medium text-[#111111] group-hover:text-[#D4AF37] transition-colors">
                        {cat}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Trending & Bestsellers Showcase */}
            <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <span className="h-[1px] w-10 bg-[#D4AF37]"></span>
                  <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
                    Featured Masterpieces
                  </span>
                  <span className="h-[1px] w-10 bg-[#D4AF37]"></span>
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light text-[#111111] tracking-tight leading-tight">
                  Trending & Bestselling Gold Jewels
                </h2>
                <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                  Handpicked 22K & 18K solid gold creations acclaimed by connoisseurs and collectors worldwide.
                </p>
              </div>

              {isLoadingProducts ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <ProductCardSkeleton count={8} />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.slice(0, 8).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.some((p) => p.id === product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onQuickView={handleQuickView}
                      onInquire={handleOpenInquiry}
                    />
                  ))}
                </div>
              )}

              <div className="text-center pt-4">
                <button
                  onClick={() => setActiveTab('products')}
                  className="py-4 px-9 rounded-full bg-[#111111] text-white hover:bg-[#D4AF37] hover:text-white font-bold text-[11px] uppercase tracking-widest transition-all cursor-pointer shadow-xl"
                >
                  View Complete Collection ({products.length} Items)
                </button>
              </div>
            </section>

            {/* AI Haute Stylist Assistant */}
            <AIStylistWidget
              allProducts={products}
              onSelectProduct={handleQuickView}
              onInquireProduct={handleOpenInquiry}
            />

            {/* Why Choose Us */}
            <WhyChooseUsSection />

            {/* Testimonials */}
            <TestimonialsSection />
          </div>
        )}

        {/* PRODUCTS CATALOG VIEW */}
        {activeTab === 'products' && (
          <div className="py-16 px-4 sm:px-6 max-w-7xl mx-auto space-y-8">
            <div className="border-b border-gray-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-6 bg-[#D4AF37]"></span>
                  <span className="text-[11px] font-mono font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
                    Our Inventory Catalog
                  </span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-serif font-light text-[#111111] tracking-tight mt-1">
                  Our Gold Collections
                </h1>
                <p className="text-xs text-gray-500 mt-1 font-light">
                  Showing {catalogProducts.length} certified 22K & 18K gold creations
                </p>
              </div>

              {/* Search Bar */}
              <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-gray-200 shadow-xs min-w-[280px]">
                <Search className="w-4 h-4 text-[#D4AF37]" />
                <input
                  type="text"
                  placeholder="Filter name, category, or SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-xs text-[#111111] placeholder-gray-400 focus:outline-none w-full font-sans"
                />
              </div>
            </div>

            {/* Filter Pills Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 no-scrollbar text-[11px]">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`py-1.5 px-4 rounded-full uppercase tracking-wider font-bold cursor-pointer shrink-0 transition-all ${
                    selectedCategory === 'All'
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'bg-gray-50 text-gray-600 hover:text-[#111111] border border-gray-200'
                  }`}
                >
                  All
                </button>
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`py-1.5 px-4 rounded-full uppercase tracking-wider font-bold cursor-pointer shrink-0 transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#111111] text-white shadow-xs'
                        : 'bg-gray-50 text-gray-600 hover:text-[#111111] border border-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Purity & Sort Controls */}
              <div className="flex items-center gap-3 text-xs font-mono w-full sm:w-auto">
                <select
                  value={selectedPurity}
                  onChange={(e) => setSelectedPurity(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="All">All Purities</option>
                  <option value="24K (999)">24K (999 Pure)</option>
                  <option value="22K (916)">22K (916 Hallmarked)</option>
                  <option value="18K (750)">18K (750 Fine)</option>
                </select>

                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="weight-desc">Gold Weight: Heavy First</option>
                  <option value="newest">New Arrivals</option>
                </select>
              </div>
            </div>

            {/* Catalog Grid */}
            {isLoadingProducts ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <ProductCardSkeleton count={8} />
              </div>
            ) : catalogProducts.length === 0 ? (
              <div className="py-20 text-center space-y-3 bg-white rounded-3xl border border-gray-200 shadow-xs">
                <Search className="w-12 h-12 text-gray-300 mx-auto" />
                <h3 className="font-serif font-medium text-lg text-[#111111]">No Jewellery Pieces Match Criteria</h3>
                <p className="text-xs text-gray-500 font-light">Try adjusting your category or search keywords.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedPurity('All');
                    setSearchQuery('');
                  }}
                  className="py-2.5 px-5 rounded-full bg-[#111111] text-white text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-[#D4AF37] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {catalogProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.some((p) => p.id === product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickView={handleQuickView}
                    onInquire={handleOpenInquiry}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* CRAFTSMANSHIP WHITE PAPER VIEW */}
        {activeTab === 'craftsmanship' && <CraftsmanshipView />}

        {/* BESPOKE CUSTOM STUDIO VIEW */}
        {activeTab === 'custom' && (
          <CustomOrderStudio
            onSuccess={(msg) => showToast(msg, 'success')}
          />
        )}

        {/* BOUTIQUE CONTACT VIEW */}
        {activeTab === 'contact' && (
          <ContactView
            onSuccess={(msg) => showToast(msg, 'success')}
          />
        )}
      </main>

      {/* Floating Action Controls */}
      {/* 1. Back To Top */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-stone-900/90 text-[#D4AF37] border border-[#D4AF37]/50 shadow-2xl hover:bg-[#D4AF37] hover:text-black transition-all cursor-pointer"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* 2. Floating WhatsApp Direct Concierge */}
      <a
        href="https://wa.me/4915567364807?text=Hello%20Parth%20Diamond,%20I%20am%20inquiring%20about%20a%20jewellery%20piece."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-2xl flex items-center gap-2 border border-emerald-400/50 hover:scale-105 transition-all cursor-pointer"
      >
        <PhoneCall className="w-4 h-4 animate-bounce" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </a>

      {/* 3. Client View Showcase Badge Indicator */}
      {isClientViewMode && (
        <div className="fixed bottom-6 left-20 z-40 hidden sm:flex items-center gap-2.5 bg-stone-900/90 backdrop-blur-md text-white border border-[#D4AF37]/50 px-4 py-2 rounded-full text-[10px] font-mono tracking-wider shadow-2xl">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[#D4AF37] font-semibold uppercase">Client Showcase Mode</span>
          <span className="text-gray-600">|</span>
          <button 
            onClick={handleToggleClientView}
            className="text-gray-300 hover:text-white underline cursor-pointer"
          >
            Exit (Alt+C)
          </button>
        </div>
      )}

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenAdmin={() => setIsAdminPanelOpen(true)}
        isClientViewMode={isClientViewMode}
        onToggleClientView={handleToggleClientView}
      />

      {/* MODALS */}
      <GoldCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        rates={goldRates}
        onRequestQuote={(calcDetails) => {
          handleOpenInquiry();
          showToast('Calculator valuation applied to private quote', 'info');
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemove={(id) => setWishlist((prev) => prev.filter((p) => p.id !== id))}
        onSelectProduct={handleQuickView}
        onInquireWishlist={() => handleOpenInquiry()}
      />

      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        isWishlisted={selectedProduct ? wishlist.some((p) => p.id === selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onInquire={handleOpenInquiry}
        onShare={handleShareProduct}
      />

      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        product={selectedProduct}
        onSuccess={(msg) => showToast(msg, 'success')}
      />

      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        token={adminToken}
        onLoginSuccess={handleAdminLoginSuccess}
        onLogout={handleAdminLogout}
        products={products}
        onRefreshProducts={loadInitialData}
        goldRates={goldRates}
        onRefreshGoldRates={loadInitialData}
        onShowToast={(msg, type) => showToast(msg, type || 'info')}
      />

      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
