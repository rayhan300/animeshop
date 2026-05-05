import { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import type { Product } from './components/Products';
import Founders from './components/Founders';
import Footer from './components/Footer';
import Cart from './components/Cart';
import type { CartItem } from './components/Cart';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [adminOpen, setAdminOpen] = useState(false);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }];
    });
    showNotification(product.name + ' added to cart!');
    setCartOpen(true);
  }, []);

  const handleUpdateQuantity = useCallback((id: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
    }
  }, []);

  const handleRemove = useCallback((id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleCategoryChange = useCallback((category: string) => {
    setActiveCategory(category);
  }, []);

  const handleAuthOpen = useCallback((mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthOpen(true);
  }, []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] scanline">
      <Header cartCount={totalItems} onCartOpen={() => setCartOpen(true)} onCategoryChange={handleCategoryChange} onAuthOpen={handleAuthOpen} />
      <Hero />
      <div className="relative h-px"><div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#b829dd]/30 to-transparent" /></div>
      <Products onAddToCart={handleAddToCart} activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
      <div className="relative h-px"><div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff2d95]/30 to-transparent" /></div>
      <Founders />
      <Footer onAdminOpen={() => setAdminOpen(true)} />
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} items={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemove={handleRemove} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} mode={authMode} />
      <AdminDashboard isOpen={adminOpen} onClose={() => { setAdminOpen(false); window.dispatchEvent(new Event('afc_products_updated')); }} />
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: 50, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 50, x: '-50%' }} className="fixed bottom-8 left-1/2 z-[90] px-6 py-3 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold rounded-xl shadow-[0_0_30px_rgba(255,45,149,0.4)]">{notification}</motion.div>
        )}
      </AnimatePresence>
      {totalItems > 0 && (
        <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setCartOpen(true)} className="fixed bottom-8 right-8 z-[60] w-16 h-16 rounded-full bg-gradient-to-r from-[#ff2d95] to-[#b829dd] flex items-center justify-center text-white shadow-[0_0_30px_rgba(255,45,149,0.5)] lg:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-white text-[#ff2d95] text-xs font-bold rounded-full flex items-center justify-center">{totalItems}</span>
        </motion.button>
      )}
    </div>
  );
}
