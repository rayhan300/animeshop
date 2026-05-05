import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search, Heart } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home', category: null },
  { name: "Men's", href: '#products', category: 'Mens' },
  { name: "Women's", href: '#products', category: 'Womens' },
  { name: 'Bags', href: '#products', category: 'Bags' },
  { name: 'Wallets', href: '#products', category: 'Wallets' },
];

interface HeaderProps {
  cartCount: number;
  onCartOpen?: () => void;
  onCategoryChange?: (category: string) => void;
  onAuthOpen?: (mode: 'login' | 'signup') => void;
}

export default function Header({ cartCount, onCartOpen, onCategoryChange, onAuthOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: typeof navLinks[0]) => {
    setActiveLink(link.name);
    setMobileOpen(false);
    if (link.category && onCategoryChange) {
      onCategoryChange(link.category);
    }
    if (link.name === 'Home' && onCategoryChange) {
      onCategoryChange('All');
    }
  };

  return (
    <>
      {/* Animated top bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[60]">
        <motion.div
          className="h-full"
          style={{ background: 'linear-gradient(90deg, #ff2d95, #b829dd, #00f0ff, #ff2d95)' }}
          animate={{ backgroundPosition: ['0% 0%', '200% 0%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className={`fixed top-[2px] left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a0f]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(184,41,221,0.15)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setActiveLink('Home');
                if (onCategoryChange) onCategoryChange('All');
              }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff2d95] to-[#b829dd] blur-md opacity-50"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <img
                  src="/images/logo.png"
                  alt="Anime Fashion Corner"
                  className="w-12 h-12 rounded-full relative z-10 border-2 border-[#b829dd]/50"
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-[Orbitron] text-lg font-bold bg-gradient-to-r from-[#ff2d95] via-[#b829dd] to-[#00f0ff] bg-clip-text text-transparent leading-tight">
                  Anime Fashion
                </h1>
                <p className="font-[Orbitron] text-xs text-[#b829dd] tracking-[0.3em] -mt-0.5">CORNER</p>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className={`relative px-4 py-2 font-[Rajdhani] text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                    activeLink === link.name
                      ? 'text-[#ff2d95]'
                      : 'text-gray-300 hover:text-white'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link);
                    const el = document.querySelector(link.href);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.name}
                  {activeLink === link.name && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff2d95] to-[#b829dd]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="hidden sm:flex w-10 h-10 items-center justify-center text-gray-400 hover:text-[#00f0ff] transition-colors"
              >
                <Search size={18} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hidden sm:flex w-10 h-10 items-center justify-center text-gray-400 hover:text-[#ff2d95] transition-colors"
              >
                <Heart size={18} />
              </motion.button>

              {/* Cart */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onCartOpen?.()}
                className="relative flex w-10 h-10 items-center justify-center text-gray-400 hover:text-[#b829dd] transition-colors"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff2d95] text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Auth buttons */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAuthOpen?.('login')}
                className="hidden md:flex px-4 py-2 text-sm font-[Rajdhani] font-semibold text-[#00f0ff] border border-[#00f0ff]/30 rounded-lg hover:bg-[#00f0ff]/10 transition-all duration-300"
              >
                Login
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAuthOpen?.('signup')}
                className="hidden md:flex px-4 py-2 text-sm font-[Rajdhani] font-semibold text-white bg-gradient-to-r from-[#ff2d95] to-[#b829dd] rounded-lg hover:shadow-[0_0_20px_rgba(255,45,149,0.4)] transition-all duration-300"
              >
                Sign Up
              </motion.button>

              {/* Mobile toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="lg:hidden flex w-10 h-10 items-center justify-center text-gray-300"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-[#2a2a3e]"
            >
              <div className="px-4 py-6 space-y-3">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="block px-4 py-3 font-[Rajdhani] text-lg font-semibold text-gray-300 hover:text-[#ff2d95] hover:bg-[#1a1a2e] rounded-lg transition-all"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link);
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <div className="flex gap-3 pt-3">
                  <button
                    onClick={() => { setMobileOpen(false); onAuthOpen?.('login'); }}
                    className="flex-1 px-4 py-3 font-[Rajdhani] font-semibold text-[#00f0ff] border border-[#00f0ff]/30 rounded-lg"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { setMobileOpen(false); onAuthOpen?.('signup'); }}
                    className="flex-1 px-4 py-3 font-[Rajdhani] font-semibold text-white bg-gradient-to-r from-[#ff2d95] to-[#b829dd] rounded-lg"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
