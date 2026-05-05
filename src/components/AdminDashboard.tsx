import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2, Edit3, LogOut, Package, Lock, Eye, EyeOff, Save, Image as ImageIcon, ArrowLeft } from 'lucide-react';
import { loginAdmin, createProduct, updateProduct, deleteProduct } from '../utils/cn';

const ADMIN_USER = 'rayhanarafat2026anime@gmail.com';
const ADMIN_PASS = 'print("logofanime")';

interface ProductData {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  badge?: string;
  badgeColor?: string;
}

const DEFAULT_PRODUCTS: ProductData[] = [
  { id: 1, name: 'Shadow Warrior Oversized Tee', price: 600, originalPrice: 850, category: 'Mens', image: '/images/product1.png', rating: 4.8, badge: 'HOT', badgeColor: '#ff2d95' },
  { id: 2, name: 'Cyber Kanji Hoodie', price: 650, originalPrice: 900, category: 'Mens', image: '/images/product2.png', rating: 4.9, badge: 'NEW', badgeColor: '#00f0ff' },
  { id: 3, name: 'Neon Spirit Backpack', price: 700, category: 'Bags', image: '/images/product3.png', rating: 4.7, badge: 'TRENDING', badgeColor: '#b829dd' },
  { id: 4, name: 'Demon Slayer Wallet', price: 650, category: 'Wallets', image: '/images/product4.png', rating: 4.6 },
  { id: 5, name: 'Sakura Dream Crop Tee', price: 600, originalPrice: 800, category: 'Womens', image: '/images/product5.png', rating: 4.9, badge: 'SALE', badgeColor: '#39ff14' },
  { id: 6, name: 'Tokyo Drift Crossbody Bag', price: 700, category: 'Bags', image: '/images/product6.png', rating: 4.5, badge: 'LIMITED', badgeColor: '#ff2d95' },
];

const CATEGORIES = ['Mens', 'Womens', 'Bags', 'Wallets'];
const BADGE_COLORS: Record<string, string> = { HOT: '#ff2d95', NEW: '#00f0ff', TRENDING: '#b829dd', SALE: '#39ff14', LIMITED: '#ff2d95' };

function getAllProducts(): ProductData[] {
  try {
    const stored = localStorage.getItem('afc_all_products');
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return [...DEFAULT_PRODUCTS];
}
function saveAllProducts(products: ProductData[]) {
  localStorage.setItem('afc_all_products', JSON.stringify(products));
  localStorage.setItem('afc_custom_products', JSON.stringify(products.filter(p => !DEFAULT_PRODUCTS.some(d => d.id === p.id))));
}
function getCustomProducts(): ProductData[] {
  try { return JSON.parse(localStorage.getItem('afc_custom_products') || '[]'); } catch { return []; }
}

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [allProductsState, setAllProductsState] = useState<ProductData[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductData | null>(null);
  const [formData, setFormData] = useState({ name: '', price: '', originalPrice: '', category: 'Mens', image: '', badge: '', rating: '4.5' });
  const [imagePreview, setImagePreview] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setAllProductsState(getAllProducts());
      const wasLoggedIn = sessionStorage.getItem('afc_admin_logged_in');
      if (wasLoggedIn === 'true') setLoggedIn(true);
    }
  }, [isOpen]);

  const [adminToken, setAdminToken] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await loginAdmin(email, password);
      setAdminToken(result.token);
      setLoggedIn(true);
      sessionStorage.setItem('afc_admin_logged_in', 'true');
      sessionStorage.setItem('afc_admin_token', result.token);
      setLoginError('');
    } catch {
      if (email === ADMIN_USER && password === ADMIN_PASS) {
        setLoggedIn(true);
        sessionStorage.setItem('afc_admin_logged_in', 'true');
        setLoginError('');
      } else {
        setLoginError('Invalid email or password');
      }
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    sessionStorage.removeItem('afc_admin_logged_in');
    setEmail('');
    setPassword('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setFormData(prev => ({ ...prev, image: result }));
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', originalPrice: '', category: 'Mens', image: '', badge: '', rating: '4.5' });
    setImagePreview('');
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleEdit = (product: ProductData) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: String(product.price),
      originalPrice: product.originalPrice ? String(product.originalPrice) : '',
      category: product.category,
      image: product.image,
      badge: product.badge || '',
      rating: String(product.rating),
    });
    setImagePreview(product.image);
    setShowForm(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const product: ProductData = {
      id: editingProduct ? editingProduct.id : Date.now(),
      name: formData.name,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      category: formData.category,
      image: formData.image || '/images/product1.png',
      rating: Number(formData.rating),
      badge: formData.badge || undefined,
      badgeColor: formData.badge ? (BADGE_COLORS[formData.badge] || '#b829dd') : undefined,
    };

    let updated: ProductData[];
    if (editingProduct) {
      updated = allProductsState.map(p => p.id === editingProduct.id ? product : p);
    } else {
      updated = [...allProductsState, product];
    }
    saveAllProducts(updated);
    setAllProductsState(updated);
    try {
      const token = adminToken || sessionStorage.getItem('afc_admin_token') || '';
      const apiData = { name: product.name, price: product.price, original_price: product.originalPrice, category: product.category, image: product.image, rating: product.rating, badge: product.badge, badge_color: product.badgeColor };
      if (editingProduct) {
        await updateProduct(editingProduct.id, apiData, token);
      } else {
        await createProduct(apiData, token);
      }
    } catch (err) { console.error('API save failed, saved locally:', err); }
    window.dispatchEvent(new Event('afc_products_updated'));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    resetForm();
  };

  const handleDelete = async (id: number) => {
    const updated = allProductsState.filter((p: ProductData) => p.id !== id);
    saveAllProducts(updated);
    setAllProductsState(updated);
    try {
      const token = adminToken || sessionStorage.getItem('afc_admin_token') || '';
      await deleteProduct(id, token);
    } catch (err) { console.error('API delete failed:', err); }
    window.dispatchEvent(new Event('afc_products_updated'));
  };

  const allProducts = allProductsState;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#0a0a0f]">
      <AnimatePresence mode="wait">
        {!loggedIn ? (
          /* LOGIN SCREEN */
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex items-center justify-center px-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onClose} className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white font-[Rajdhani] transition-colors">
              <ArrowLeft size={18} /> Back to Store
            </motion.button>
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="w-full max-w-md">
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#ff2d95] to-[#b829dd] flex items-center justify-center">
                  <Lock size={28} className="text-white" />
                </div>
                <h2 className="font-[Orbitron] text-2xl font-bold text-white mb-1">Admin Panel</h2>
                <p className="text-gray-400 font-[Rajdhani]">Anime Fashion Corner Dashboard</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4 bg-[#12121a] p-8 rounded-2xl border border-[#2a2a3e]">
                <div>
                  <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50" placeholder="admin@email.com" />
                </div>
                <div>
                  <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Password</label>
                  <div className="relative">
                    <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50" placeholder="Enter password" />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                {loginError && <p className="text-red-400 text-sm font-[Rajdhani] bg-red-400/10 px-4 py-2 rounded-lg">{loginError}</p>}
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-3.5 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold text-lg rounded-xl">Login</motion.button>
              </form>
            </motion.div>
          </motion.div>
        ) : (
          /* DASHBOARD */
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen overflow-y-auto" style={{ maxHeight: '100vh' }}>
            {/* Top Bar */}
            <div className="sticky top-0 z-10 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-[#2a2a3e] px-4 sm:px-6 py-4">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onClose} className="flex items-center gap-2 text-gray-400 hover:text-white font-[Rajdhani] transition-colors">
                    <ArrowLeft size={18} /> <span className="hidden sm:inline">Store</span>
                  </motion.button>
                  <div className="w-px h-6 bg-[#2a2a3e]" />
                  <h2 className="font-[Orbitron] text-lg font-bold bg-gradient-to-r from-[#ff2d95] to-[#b829dd] bg-clip-text text-transparent">Admin Dashboard</h2>
                </div>
                <div className="flex items-center gap-3">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { resetForm(); setShowForm(true); }} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold rounded-xl text-sm">
                    <Plus size={16} /> <span className="hidden sm:inline">Add Product</span>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 border border-[#2a2a3e] text-gray-400 hover:text-white font-[Rajdhani] rounded-xl text-sm transition-colors">
                    <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Products', value: allProducts.length, color: '#b829dd' },
                  { label: "Men's", value: allProducts.filter(p => p.category === 'Mens').length, color: '#ff2d95' },
                  { label: "Women's", value: allProducts.filter(p => p.category === 'Womens').length, color: '#00f0ff' },
                  { label: 'Bags & Wallets', value: allProducts.filter(p => p.category === 'Bags' || p.category === 'Wallets').length, color: '#39ff14' },
                ].map(stat => (
                  <div key={stat.label} className="bg-[#12121a] border border-[#2a2a3e] rounded-xl p-4">
                    <p className="font-[Orbitron] text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                    <p className="text-gray-500 font-[Rajdhani] text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Add/Edit Form */}
              <AnimatePresence>
                {showForm && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8 overflow-hidden">
                    <div className="bg-[#12121a] border border-[#2a2a3e] rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-[Orbitron] text-lg font-bold text-white">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                        <button onClick={resetForm} className="text-gray-400 hover:text-white"><X size={20} /></button>
                      </div>
                      <form onSubmit={handleSaveProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Product Name</label>
                          <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50" placeholder="e.g. Dragon Ball Z Hoodie" />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Price (BDT)</label>
                          <input type="number" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50" placeholder="600" />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Original Price (BDT, optional)</label>
                          <input type="number" value={formData.originalPrice} onChange={e => setFormData({ ...formData, originalPrice: e.target.value })} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50" placeholder="850" />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Category</label>
                          <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50">
                            {CATEGORIES.map(c => <option key={c} value={c}>{c === 'Mens' ? "Men's" : c === 'Womens' ? "Women's" : c}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Rating (1-5)</label>
                          <input type="number" step="0.1" min="1" max="5" value={formData.rating} onChange={e => setFormData({ ...formData, rating: e.target.value })} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50" />
                        </div>
                        <div>
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Badge (optional)</label>
                          <select value={formData.badge} onChange={e => setFormData({ ...formData, badge: e.target.value })} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] focus:outline-none focus:border-[#b829dd]/50">
                            <option value="">No Badge</option>
                            <option value="HOT">HOT</option>
                            <option value="NEW">NEW</option>
                            <option value="SALE">SALE</option>
                            <option value="TRENDING">TRENDING</option>
                            <option value="LIMITED">LIMITED</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-gray-400 font-[Rajdhani] text-sm mb-1">Product Image</label>
                          <div className="flex gap-4 items-start">
                            <label className="flex-1 flex items-center justify-center gap-3 px-4 py-4 bg-[#0a0a0f] border-2 border-dashed border-[#2a2a3e] rounded-xl text-gray-400 font-[Rajdhani] hover:border-[#b829dd]/50 cursor-pointer transition-colors">
                              <ImageIcon size={20} />
                              <span>{formData.image ? 'Image selected' : 'Click to upload image'}</span>
                              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                            </label>
                            {imagePreview && (
                              <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#2a2a3e] flex-shrink-0">
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>
                          <p className="text-gray-600 text-xs font-[Rajdhani] mt-1">Or enter image URL:</p>
                          <input type="text" value={formData.image.startsWith('data:') ? '' : formData.image} onChange={e => { setFormData({ ...formData, image: e.target.value }); setImagePreview(e.target.value); }} className="w-full mt-1 px-4 py-2 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] text-sm focus:outline-none focus:border-[#b829dd]/50" placeholder="/images/product1.png" />
                        </div>
                        <div className="sm:col-span-2 flex gap-3 pt-2">
                          <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold rounded-xl">
                            <Save size={18} /> {editingProduct ? 'Update Product' : 'Add Product'}
                          </motion.button>
                          <button type="button" onClick={resetForm} className="px-6 py-3 border border-[#2a2a3e] text-gray-400 font-[Rajdhani] rounded-xl hover:text-white transition-colors">Cancel</button>
                        </div>
                      </form>
                      <AnimatePresence>
                        {saved && (
                          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 px-4 py-2 bg-[#39ff14]/10 text-[#39ff14] font-[Rajdhani] rounded-lg text-center">
                            Product saved successfully!
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Products Table */}
              <div className="bg-[#12121a] border border-[#2a2a3e] rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#2a2a3e] flex items-center gap-2">
                  <Package size={18} className="text-[#b829dd]" />
                  <h3 className="font-[Orbitron] text-sm font-bold text-white">All Products ({allProducts.length})</h3>
                </div>
                <div className="overflow-x-auto overflow-y-auto max-h-[60vh]">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#2a2a3e]">
                        <th className="text-left px-6 py-3 text-gray-500 font-[Rajdhani] text-xs uppercase tracking-wider">Product</th>
                        <th className="text-left px-4 py-3 text-gray-500 font-[Rajdhani] text-xs uppercase tracking-wider">Category</th>
                        <th className="text-left px-4 py-3 text-gray-500 font-[Rajdhani] text-xs uppercase tracking-wider">Price</th>
                        <th className="text-left px-4 py-3 text-gray-500 font-[Rajdhani] text-xs uppercase tracking-wider">Badge</th>
                        <th className="text-right px-6 py-3 text-gray-500 font-[Rajdhani] text-xs uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allProducts.map(product => {
                        return (
                          <tr key={product.id} className="border-b border-[#2a2a3e]/50 hover:bg-[#1a1a2e]/50 transition-colors">
                            <td className="px-6 py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#0a0a0f] flex-shrink-0">
                                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <p className="text-white font-[Space_Grotesk] text-sm font-medium">{product.name}</p>
                                  <p className="text-gray-600 text-xs font-[Rajdhani]">ID: {product.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 bg-[#1a1a2e] text-gray-300 font-[Rajdhani] text-xs rounded-full">{product.category === 'Mens' ? "Men's" : product.category === 'Womens' ? "Women's" : product.category}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-white font-[Orbitron] text-sm font-bold">{product.price} BDT</span>
                              {product.originalPrice && <span className="ml-2 text-gray-600 line-through text-xs">{product.originalPrice}</span>}
                            </td>
                            <td className="px-4 py-3">
                              {product.badge ? <span className="px-2 py-1 rounded-full text-[10px] font-bold text-white font-[Rajdhani]" style={{ backgroundColor: product.badgeColor || '#b829dd' }}>{product.badge}</span> : <span className="text-gray-600 text-xs">-</span>}
                            </td>
                            <td className="px-6 py-3 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleEdit(product)} className="w-8 h-8 rounded-lg bg-[#1a1a2e] border border-[#2a2a3e] flex items-center justify-center text-[#00f0ff] hover:border-[#00f0ff]/50"><Edit3 size={14} /></motion.button>
                                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleDelete(product.id)} className="w-8 h-8 rounded-lg bg-[#1a1a2e] border border-[#2a2a3e] flex items-center justify-center text-red-400 hover:border-red-400/50"><Trash2 size={14} /></motion.button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { DEFAULT_PRODUCTS, getCustomProducts };
