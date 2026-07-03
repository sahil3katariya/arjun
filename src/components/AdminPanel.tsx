import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Inquiry, GoldRates, ProductCategory, GoldPurity, AvailabilityStatus } from '../types';
import { 
  adminLogin, fetchAdminInquiries, updateInquiryStatus, 
  addProduct, updateProduct, deleteProduct, bulkDeleteProducts, 
  uploadImage, updateGoldRates 
} from '../services/api';
import { 
  Lock, UserCheck, ShieldAlert, Plus, Edit, Trash2, CheckCircle2, 
  X, Search, Filter, RefreshCw, Upload, DollarSign, Package, 
  MessageSquare, TrendingUp, Sparkles, LogOut, CheckSquare, Square,
  Crown, User
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  token: string | null;
  onLoginSuccess: (token: string) => void;
  onLogout: () => void;
  products: Product[];
  onRefreshProducts: () => void;
  goldRates: GoldRates | null;
  onRefreshGoldRates: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  token,
  onLoginSuccess,
  onLogout,
  products,
  onRefreshProducts,
  goldRates,
  onRefreshGoldRates,
  onShowToast
}) => {
  // Login credentials
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Admin Tab
  const [adminTab, setAdminTab] = useState<'inventory' | 'inquiries' | 'rates'>('inventory');

  // Inquiries State
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoadingInquiries, setIsLoadingInquiries] = useState(false);

  // Product Filter & Search
  const [adminSearch, setAdminSearch] = useState('');
  const [adminCategory, setAdminCategory] = useState('All');
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  // Product Add/Edit Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Form Fields
  const [formSku, setFormSku] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('Necklaces');
  const [formPrice, setFormPrice] = useState<number>(1000);
  const [formWeightGrams, setFormWeightGrams] = useState<number>(15.0);
  const [formPurity, setFormPurity] = useState<GoldPurity>('22K (916)');
  const [formDescription, setFormDescription] = useState('');
  const [formImages, setFormImages] = useState<string[]>([]);
  const [formTrending, setFormTrending] = useState(false);
  const [formBestseller, setFormBestseller] = useState(false);
  const [formNewArrival, setFormNewArrival] = useState(false);
  const [formAvailability, setFormAvailability] = useState<AvailabilityStatus>('In Stock');
  const [formMakingChargePercent, setFormMakingChargePercent] = useState<number>(10);
  const [formGemstones, setFormGemstones] = useState('');
  const [formMetalType, setFormMetalType] = useState<'Yellow Gold' | 'Rose Gold' | 'White Gold' | 'Two-Tone Gold'>('Yellow Gold');

  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Rate Editing
  const [editRate24K, setEditRate24K] = useState(goldRates?.rate24KPerGram || 82.50);
  const [editRate22K, setEditRate22K] = useState(goldRates?.rate22KPerGram || 75.60);
  const [editRate18K, setEditRate18K] = useState(goldRates?.rate18KPerGram || 62.10);

  useEffect(() => {
    if (token) {
      loadInquiries();
    }
  }, [token]);

  useEffect(() => {
    if (goldRates) {
      setEditRate24K(goldRates.rate24KPerGram);
      setEditRate22K(goldRates.rate22KPerGram);
      setEditRate18K(goldRates.rate18KPerGram);
    }
  }, [goldRates]);

  const loadInquiries = async () => {
    if (!token) return;
    setIsLoadingInquiries(true);
    try {
      const data = await fetchAdminInquiries(token);
      setInquiries(data);
    } catch (err) {
      console.error('Inquiries load error:', err);
    } finally {
      setIsLoadingInquiries(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    const trimmedUsername = username.trim();
    if (!trimmedUsername || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }

    setIsLoggingIn(true);
    try {
      const result = await adminLogin(trimmedUsername, password);
      onLoginSuccess(result.token);
      onShowToast('Admin authentication granted. Welcome back!', 'success');
      setPassword('');
    } catch (err: any) {
      setLoginError(err.message || 'Authentication failed');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormSku(`SKU-${Math.floor(1000 + Math.random() * 9000)}`);
    setFormName('');
    setFormCategory('Necklaces');
    setFormPrice(2500);
    setFormWeightGrams(20);
    setFormPurity('22K (916)');
    setFormDescription('');
    setFormImages(['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85']);
    setFormTrending(false);
    setFormBestseller(false);
    setFormNewArrival(true);
    setFormAvailability('In Stock');
    setFormMakingChargePercent(10);
    setFormGemstones('');
    setFormMetalType('Yellow Gold');
    setIsProductModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormSku(p.sku);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormPrice(p.price);
    setFormWeightGrams(p.weightGrams);
    setFormPurity(p.purity);
    setFormDescription(p.description);
    setFormImages(p.images.length > 0 ? p.images : ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85']);
    setFormTrending(p.trending);
    setFormBestseller(p.bestseller);
    setFormNewArrival(p.newArrival);
    setFormAvailability(p.availability);
    setFormMakingChargePercent(p.makingChargePercent);
    setFormGemstones(p.gemstones || '');
    setFormMetalType(p.metalType || 'Yellow Gold');
    setIsProductModalOpen(true);
  };

  const handleImageUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;

    setIsUploadingImage(true);
    try {
      const url = await uploadImage(file, token);
      setFormImages([url, ...formImages]);
      onShowToast('Product image uploaded successfully', 'success');
    } catch (err) {
      onShowToast('Image upload failed', 'error');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    const payload: Partial<Product> = {
      sku: formSku,
      name: formName,
      category: formCategory,
      price: Number(formPrice),
      weightGrams: Number(formWeightGrams),
      purity: formPurity,
      description: formDescription,
      images: formImages.filter(img => img.trim() !== ''),
      trending: formTrending,
      bestseller: formBestseller,
      newArrival: formNewArrival,
      availability: formAvailability,
      makingChargePercent: Number(formMakingChargePercent),
      gemstones: formGemstones,
      metalType: formMetalType
    };

    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, payload, token);
        onShowToast(`Updated "${formName}" successfully`, 'success');
      } else {
        await addProduct(payload, token);
        onShowToast(`Created new product "${formName}"`, 'success');
      }
      setIsProductModalOpen(false);
      onRefreshProducts();
    } catch (err) {
      onShowToast('Failed to save product', 'error');
    }
  };

  const handleDeleteSingleProduct = async (id: string, name: string) => {
    if (!token) return;
    if (window.confirm(`Are you sure you want to permanently remove "${name}" from inventory?`)) {
      try {
        await deleteProduct(id, token);
        onShowToast(`Deleted "${name}"`, 'info');
        onRefreshProducts();
      } catch (err) {
        onShowToast('Failed to delete product', 'error');
      }
    }
  };

  const handleBulkDelete = async () => {
    if (!token || selectedProductIds.length === 0) return;
    if (window.confirm(`Delete ${selectedProductIds.length} selected items permanently?`)) {
      try {
        await bulkDeleteProducts(selectedProductIds, token);
        onShowToast(`Successfully deleted ${selectedProductIds.length} items`, 'info');
        setSelectedProductIds([]);
        onRefreshProducts();
      } catch (err) {
        onShowToast('Bulk delete failed', 'error');
      }
    }
  };

  const handleToggleSelectAll = () => {
    if (selectedProductIds.length === filteredProducts.length) {
      setSelectedProductIds([]);
    } else {
      setSelectedProductIds(filteredProducts.map(p => p.id));
    }
  };

  const handleToggleSelectId = (id: string) => {
    if (selectedProductIds.includes(id)) {
      setSelectedProductIds(selectedProductIds.filter(i => i !== id));
    } else {
      setSelectedProductIds([...selectedProductIds, id]);
    }
  };

  const handleUpdateInquiry = async (id: string, status: 'New' | 'Contacted' | 'Closed') => {
    if (!token) return;
    try {
      await updateInquiryStatus(id, status, token);
      onShowToast(`Inquiry status updated to ${status}`, 'success');
      loadInquiries();
    } catch (err) {
      onShowToast('Failed to update inquiry', 'error');
    }
  };

  const handleSaveRates = async () => {
    if (!token) return;
    try {
      await updateGoldRates({
        rate24KPerGram: Number(editRate24K),
        rate22KPerGram: Number(editRate22K),
        rate18KPerGram: Number(editRate18K)
      }, token);
      onShowToast('Live market gold spot rates updated!', 'success');
      onRefreshGoldRates();
    } catch (err) {
      onShowToast('Failed to update rates', 'error');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(adminSearch.toLowerCase()) || p.sku.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesCat = adminCategory === 'All' || p.category === adminCategory;
    return matchesSearch && matchesCat;
  });

  const totalInventoryValue = products.reduce((acc, p) => acc + p.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="admin-panel-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          className={`relative w-full my-auto text-left bg-white border border-gray-200/80 shadow-2xl overflow-y-auto transition-all duration-300 ${
            !token
              ? 'max-w-sm w-full max-h-[90vh] rounded-2xl sm:rounded-3xl p-5 sm:p-6'
              : 'max-w-6xl h-[90vh] rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between'
          }`}
        >
          {/* If LOGGED IN -> Show Header bar */}
          {token && (
            <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-gray-50 border border-gray-200 text-[#D4AF37]">
                  <UserCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-xl font-serif font-medium text-[#111111]">
                    Parth Diamond Admin Dashboard
                  </h2>
                  <p className="text-[10px] sm:text-xs text-gray-400 font-light">
                    Inventory & Spot Rate Management
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onLogout}
                  className="py-1.5 sm:py-2 px-3 sm:px-4 rounded-full border border-gray-200 hover:border-red-500 text-gray-600 hover:text-red-600 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 sm:p-2 rounded-full border border-gray-200 text-gray-400 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          )}

          {/* If NOT LOGGED IN -> Show Ultra-Compact, Pretty Luxury Login Card */}
          {!token ? (
            <div className="relative text-[#111111]">
              {/* Decorative Gold Accent Line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />

              {/* Modal Close Button */}
              <button
                onClick={onClose}
                className="absolute -top-1 -right-1 p-1.5 rounded-full text-gray-400 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
                title="Close Portal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Luxury Brand Header */}
              <div className="text-center mb-4 pt-2">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#111111] shadow-md mx-auto mb-2.5 border border-[#D4AF37]/60 flex items-center justify-center">
                  <img 
                    src="/parth_diamond_logo.jpg" 
                    alt="Parth Diamond Logo" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-cinzel text-sm sm:text-base font-semibold tracking-[0.22em] text-[#111111] uppercase block border-b border-[#D4AF37]/60 pb-0.5 w-max mx-auto">
                  PARTH DIAMOND
                </span>
                <span className="text-[8.5px] font-mono tracking-[0.18em] text-gray-400 uppercase block mt-1 font-medium">
                  Staff Management Portal
                </span>
              </div>

              {/* Error Alert */}
              {loginError && (
                <div className="mb-3 p-2 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[11px] text-center font-medium shadow-xs">
                  {loginError}
                </div>
              )}

              {/* Secure Login Form */}
              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Username
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter admin username"
                      className="w-full bg-gray-50/90 border border-gray-200 rounded-xl pl-8 pr-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full bg-gray-50/90 border border-gray-200 rounded-xl pl-8 pr-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full py-2.5 px-4 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white hover:text-[#111111] font-bold text-[10px] sm:text-[11px] uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-md active:scale-[0.98] mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoggingIn ? 'Authenticating...' : 'Sign In To Dashboard'}
                </button>
              </form>
            </div>
          ) : (
            /* LOGGED IN ADMIN DASHBOARD */
            <div className="flex-1 flex flex-col min-h-0 space-y-4 my-4 overflow-hidden">
              {/* Stat Cards Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
                <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-gray-200 flex items-center gap-3">
                  <Package className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block">TOTAL PRODUCTS</span>
                    <strong className="text-[#111111] text-sm font-bold">{products.length} Items</strong>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-gray-200 flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <div>
                    <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block">CATALOG VALUATION</span>
                    <strong className="text-[#111111] text-sm font-bold font-mono">${totalInventoryValue.toLocaleString()}</strong>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-gray-200 flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-amber-500" />
                  <div>
                    <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block">INQUIRIES</span>
                    <strong className="text-[#111111] text-sm font-bold">{inquiries.length} Messages</strong>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-gray-200 flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block">22K SPOT RATE</span>
                    <strong className="text-[#111111] text-sm font-bold font-mono">${goldRates?.rate22KPerGram.toFixed(2)}/g</strong>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-gray-100 shrink-0 pb-2">
                <button
                  onClick={() => setAdminTab('inventory')}
                  className={`py-2 px-4 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                    adminTab === 'inventory'
                      ? 'bg-[#111111] text-white font-bold'
                      : 'text-gray-500 hover:text-[#111111] hover:bg-gray-100'
                  }`}
                >
                  Inventory Management ({products.length})
                </button>

                <button
                  onClick={() => setAdminTab('inquiries')}
                  className={`py-2 px-4 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                    adminTab === 'inquiries'
                      ? 'bg-[#111111] text-white font-bold'
                      : 'text-gray-500 hover:text-[#111111] hover:bg-gray-100'
                  }`}
                >
                  Customer Inquiries ({inquiries.length})
                </button>

                <button
                  onClick={() => setAdminTab('rates')}
                  className={`py-2 px-4 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                    adminTab === 'rates'
                      ? 'bg-[#111111] text-white font-bold'
                      : 'text-gray-500 hover:text-[#111111] hover:bg-gray-100'
                  }`}
                >
                  Gold Spot Rates
                </button>
              </div>

              {/* TAB 1: INVENTORY MANAGEMENT */}
              {adminTab === 'inventory' && (
                <div className="flex-1 flex flex-col min-h-0 space-y-3 overflow-hidden">
                  {/* Controls Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                      <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-2xl border border-gray-200 text-xs flex-1">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search product name or SKU..."
                          value={adminSearch}
                          onChange={(e) => setAdminSearch(e.target.value)}
                          className="bg-transparent text-[#111111] placeholder-gray-400 focus:outline-none w-full"
                        />
                      </div>

                      <select
                        value={adminCategory}
                        onChange={(e) => setAdminCategory(e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-2xl px-3 py-2 text-xs text-[#111111] focus:outline-none"
                      >
                        <option value="All">All Categories</option>
                        {['Necklaces', 'Chains', 'Rings', 'Earrings', 'Bangles', 'Bracelets', 'Pendants', 'Bridal Collections', "Men's Jewellery", 'Kids Jewellery', 'Coins', 'Custom Jewellery'].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      {selectedProductIds.length > 0 && (
                        <button
                          onClick={handleBulkDelete}
                          className="py-2.5 px-4 rounded-full bg-red-50 border border-red-200 text-red-600 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Selected ({selectedProductIds.length})</span>
                        </button>
                      )}

                      <button
                        onClick={handleOpenAddModal}
                        className="py-2.5 px-5 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
                      >
                        <Plus className="w-4 h-4 text-[#D4AF37]" />
                        <span>Add New Jewellery Piece</span>
                      </button>
                    </div>
                  </div>

                  {/* Inventory Table */}
                  <div className="flex-1 overflow-y-auto border border-gray-200 rounded-2xl bg-white">
                    <table className="w-full text-left text-xs font-sans">
                      <thead className="bg-gray-50 text-gray-500 uppercase text-[9px] font-bold tracking-wider sticky top-0 z-10 border-b border-gray-200">
                        <tr>
                          <th className="p-3 w-10 text-center">
                            <button onClick={handleToggleSelectAll} className="cursor-pointer">
                              {selectedProductIds.length === filteredProducts.length && filteredProducts.length > 0 ? (
                                <CheckSquare className="w-4 h-4 text-[#111111]" />
                              ) : (
                                <Square className="w-4 h-4 text-gray-300" />
                              )}
                            </button>
                          </th>
                          <th className="p-3">Piece & SKU</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Purity & Weight</th>
                          <th className="p-3">Price</th>
                          <th className="p-3">Badges</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-gray-600">
                        {filteredProducts.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="p-8 text-center text-gray-400">
                              No products match your current search filter.
                            </td>
                          </tr>
                        ) : (
                          filteredProducts.map((p) => {
                            const isSelected = selectedProductIds.includes(p.id);
                            return (
                              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-3 text-center">
                                  <button onClick={() => handleToggleSelectId(p.id)} className="cursor-pointer">
                                    {isSelected ? (
                                      <CheckSquare className="w-4 h-4 text-[#111111]" />
                                    ) : (
                                      <Square className="w-4 h-4 text-gray-300" />
                                    )}
                                  </button>
                                </td>
                                <td className="p-3">
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={p.images[0] || ''}
                                      alt=""
                                      className="w-10 h-10 rounded-xl object-cover bg-gray-50 border border-gray-200 shrink-0"
                                    />
                                    <div>
                                      <strong className="text-[#111111] font-serif font-medium text-xs block line-clamp-1">{p.name}</strong>
                                      <span className="text-[10px] text-gray-400 font-mono">{p.sku}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-3 text-gray-500">{p.category}</td>
                                <td className="p-3 font-mono">
                                  <span className="text-[#111111] font-bold">{p.purity}</span>
                                  <span className="text-gray-400 block text-[10px]">{p.weightGrams}g</span>
                                </td>
                                <td className="p-3 text-[#111111] font-mono font-bold">${p.price.toLocaleString()}</td>
                                <td className="p-3">
                                  <div className="flex flex-wrap gap-1">
                                    {p.trending && <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[9px] font-bold">Trending</span>}
                                    {p.bestseller && <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[9px] font-bold">Bestseller</span>}
                                  </div>
                                </td>
                                <td className="p-3 text-right">
                                  <div className="flex items-center justify-end gap-1">
                                    <button
                                      onClick={() => handleOpenEditModal(p)}
                                      className="p-1.5 rounded-full border border-gray-200 hover:border-[#111111] text-gray-600 hover:text-[#111111] transition-colors cursor-pointer"
                                      title="Edit Product"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteSingleProduct(p.id, p.name)}
                                      className="p-1.5 rounded-full border border-gray-200 hover:border-red-500 text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                                      title="Delete Product"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 2: CUSTOMER INQUIRIES */}
              {adminTab === 'inquiries' && (
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {isLoadingInquiries ? (
                    <div className="p-8 text-center text-gray-400">Loading client inquiries...</div>
                  ) : inquiries.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">No customer inquiries recorded yet.</div>
                  ) : (
                    inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 rounded-2xl bg-[#F9F9F9] border border-gray-200 space-y-2 text-xs font-sans"
                      >
                        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                          <div>
                            <strong className="text-[#111111] text-sm font-serif font-medium">{inq.name}</strong>
                            <span className="text-gray-400 ml-2 font-mono text-[10px]">({inq.type})</span>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            inq.status === 'New' ? 'bg-amber-100 text-amber-800' :
                            inq.status === 'Contacted' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            Status: {inq.status}
                          </span>
                        </div>

                        <div className="text-gray-600 space-y-1 font-light">
                          <p><strong>Email:</strong> {inq.email} | <strong>Phone:</strong> {inq.phone}</p>
                          {inq.productName && <p className="text-[#D4AF37] font-semibold">Inquired Item: {inq.productName} (SKU: {inq.productSKU})</p>}
                          <p className="text-gray-700 italic bg-white p-3 rounded-xl border border-gray-200 mt-1">
                            "{inq.message}"
                          </p>
                        </div>

                        <div className="pt-2 flex items-center justify-between text-[11px]">
                          <span className="text-gray-400 font-mono text-[10px]">{new Date(inq.createdAt).toLocaleString()}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleUpdateInquiry(inq.id, 'Contacted')}
                              className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 cursor-pointer font-bold text-[10px] uppercase"
                            >
                              Mark Contacted
                            </button>
                            <button
                              onClick={() => handleUpdateInquiry(inq.id, 'Closed')}
                              className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 cursor-pointer font-bold text-[10px] uppercase"
                            >
                              Mark Closed
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB 3: GOLD SPOT RATES */}
              {adminTab === 'rates' && (
                <div className="p-6 rounded-3xl bg-[#F9F9F9] border border-gray-200 max-w-xl space-y-6">
                  <div>
                    <h3 className="text-lg font-serif font-medium text-[#111111]">Live Spot Gold Price Manager</h3>
                    <p className="text-xs text-gray-500 font-light mt-1">
                      Adjust per-gram market spot prices for instant global calculator & catalog sync.
                    </p>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    <div>
                      <label className="block text-gray-500 mb-1">24K Spot Price ($ / gram)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={editRate24K}
                        onChange={(e) => setEditRate24K(parseFloat(e.target.value) || 0)}
                        className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-1">22K Spot Price ($ / gram)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={editRate22K}
                        onChange={(e) => setEditRate22K(parseFloat(e.target.value) || 0)}
                        className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-1">18K Spot Price ($ / gram)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={editRate18K}
                        onChange={(e) => setEditRate18K(parseFloat(e.target.value) || 0)}
                        className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveRates}
                    className="w-full py-3.5 px-4 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer shadow-md"
                  >
                    Broadcast Updated Gold Spot Rates
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ADD / EDIT PRODUCT MODAL */}
          <AnimatePresence>
            {isProductModalOpen && (
              <motion.div
                key="admin-product-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 text-[#111111] shadow-2xl space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <h3 className="text-xl font-serif font-medium text-[#111111]">
                      {editingProduct ? `Edit "${editingProduct.name}"` : 'Add New Gold Masterwork'}
                    </h3>
                    <button
                      onClick={() => setIsProductModalOpen(false)}
                      className="text-gray-400 hover:text-[#111111] p-2 rounded-full hover:bg-gray-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">SKU Code</label>
                        <input
                          type="text"
                          required
                          value={formSku}
                          onChange={(e) => setFormSku(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Product Name</label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Category</label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                        >
                          {['Necklaces', 'Chains', 'Rings', 'Earrings', 'Bangles', 'Bracelets', 'Pendants', 'Bridal Collections', "Men's Jewellery", 'Kids Jewellery', 'Coins', 'Custom Jewellery'].map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Gold Purity Grade</label>
                        <select
                          value={formPurity}
                          onChange={(e) => setFormPurity(e.target.value as GoldPurity)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="24K (999)">24K (999 Pure Bullion)</option>
                          <option value="22K (916)">22K (916 Hallmarked)</option>
                          <option value="18K (750)">18K (750 Fine Gold)</option>
                          <option value="14K (585)">14K (585 Solid Gold)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Gold Weight (Grams)</label>
                        <input
                          type="number"
                          step="0.1"
                          required
                          value={formWeightGrams}
                          onChange={(e) => setFormWeightGrams(parseFloat(e.target.value) || 0)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Price ($ USD)</label>
                        <input
                          type="number"
                          required
                          value={formPrice}
                          onChange={(e) => setFormPrice(parseFloat(e.target.value) || 0)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Making Charge (%)</label>
                        <input
                          type="number"
                          value={formMakingChargePercent}
                          onChange={(e) => setFormMakingChargePercent(parseFloat(e.target.value) || 0)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] font-mono focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Availability Status</label>
                        <select
                          value={formAvailability}
                          onChange={(e) => setFormAvailability(e.target.value as AvailabilityStatus)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="In Stock">In Stock</option>
                          <option value="Made to Order">Made to Order</option>
                          <option value="Out of Stock">Out of Stock</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Jewellery Description</label>
                      <textarea
                        rows={3}
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Gemstones / Diamonds (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. 1.2ct VVS Solitaire & Emerald Drops"
                        value={formGemstones}
                        onChange={(e) => setFormGemstones(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    {/* Image Upload or URL */}
                    <div>
                      <label className="block text-gray-500 mb-1 font-mono text-[10px] uppercase">Image Source (URLs or Direct File Upload)</label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          placeholder="Image URL..."
                          value={formImages[0] || ''}
                          onChange={(e) => setFormImages([e.target.value, ...formImages.slice(1)])}
                          className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                        />
                        <label className="py-2.5 px-4 rounded-full bg-gray-200 hover:bg-gray-300 text-[#111111] font-semibold cursor-pointer flex items-center gap-1 shrink-0 text-xs">
                          <Upload className="w-4 h-4" />
                          <span>{isUploadingImage ? 'Uploading...' : 'Upload File'}</span>
                          <input type="file" accept="image/*" onChange={handleImageUploadFile} className="hidden" />
                        </label>
                      </div>
                    </div>

                    {/* Badges Checkboxes */}
                    <div className="flex flex-wrap gap-4 pt-2 font-sans text-xs">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formTrending}
                          onChange={(e) => setFormTrending(e.target.checked)}
                          className="accent-[#111111]"
                        />
                        <span>Mark as Trending</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formBestseller}
                          onChange={(e) => setFormBestseller(e.target.checked)}
                          className="accent-[#111111]"
                        />
                        <span>Mark as Bestseller</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formNewArrival}
                          onChange={(e) => setFormNewArrival(e.target.checked)}
                          className="accent-[#111111]"
                        />
                        <span>Mark as New Arrival</span>
                      </label>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsProductModalOpen(false)}
                        className="py-3 px-6 rounded-full border border-gray-200 text-gray-500 hover:text-[#111111] font-bold text-[10px] uppercase tracking-widest"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="py-3 px-6 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest transition-all shadow-md"
                      >
                        Save Product Piece
                      </button>
                    </div>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
