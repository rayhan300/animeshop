import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Eye, Heart, Filter, ArrowUpRight } from 'lucide-react';
import { fetchProducts } from '../utils/cn';

export interface Product {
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

export const products: Product[] = [
  { id: 1, name: 'Shadow Warrior Oversized Tee', price: 600, originalPrice: 850, category: 'Mens', image: '/images/product1.png', rating: 4.8, badge: 'HOT', badgeColor: '#ff2d95' },
  { id: 2, name: 'Cyber Kanji Hoodie', price: 650, originalPrice: 900, category: 'Mens', image: '/images/product2.png', rating: 4.9, badge: 'NEW', badgeColor: '#00f0ff' },
  { id: 3, name: 'Neon Spirit Backpack', price: 700, category: 'Bags', image: '/images/product3.png', rating: 4.7, badge: 'TRENDING', badgeColor: '#b829dd' },
  { id: 4, name: 'Demon Slayer Wallet', price: 650, category: 'Wallets', image: '/images/product4.png', rating: 4.6 },
  { id: 5, name: 'Sakura Dream Crop Tee', price: 600, originalPrice: 800, category: 'Womens', image: '/images/product5.png', rating: 4.9, badge: 'SALE', badgeColor: '#39ff14' },
  { id: 6, name: 'Tokyo Drift Crossbody Bag', price: 700, category: 'Bags', image: '/images/product6.png', rating: 4.5, badge: 'LIMITED', badgeColor: '#ff2d95' },
];

const categories = ['All', 'Mens', 'Womens', 'Bags', 'Wallets'];
const categoryLabels: Record<string, string> = { All: 'All', Mens: "Men's", Womens: "Women's", Bags: 'Bags', Wallets: 'Wallets' };

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } },
};

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function Products({ onAddToCart, activeCategory, onCategoryChange }: ProductsProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [customProducts, setCustomProducts] = useState<Product[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      const dbProducts = await fetchProducts();
      if (dbProducts && dbProducts.length > 0) {
        setCustomProducts(dbProducts.map((p: Record<string, unknown>) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          originalPrice: p.original_price,
          category: p.category,
          image: p.image,
          rating: p.rating,
          badge: p.badge,
          badgeColor: p.badge_color,
        })));
      } else {
        const stored = localStorage.getItem('afc_all_products');
        if (stored) {
          try { setCustomProducts(JSON.parse(stored)); } catch { setCustomProducts([]); }
        }
      }
    };
    loadProducts();
    window.addEventListener('afc_products_updated', loadProducts);
    return () => { window.removeEventListener('afc_products_updated', loadProducts); };
  }, []);

  const allProducts = customProducts.length > 0 ? customProducts : products;
  const filtered = activeCategory === 'All' ? allProducts : allProducts.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#b829dd]/5 blur-[100px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <motion.span className="inline-block font-[Rajdhani] text-sm font-semibold tracking-[0.3em] text-[#b829dd] uppercase mb-4" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}>Our Collection</motion.span>
          <h2 className="font-[Orbitron] text-4xl sm:text-5xl font-black text-white mb-4">TRENDING <span className="bg-gradient-to-r from-[#ff2d95] to-[#b829dd] bg-clip-text text-transparent">DROPS</span></h2>
          <p className="text-gray-400 font-[Rajdhani] text-lg max-w-2xl mx-auto">Handpicked anime-inspired pieces crafted for those who dare to stand out.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onCategoryChange(cat)} className={`px-6 py-2.5 rounded-full font-[Rajdhani] font-semibold text-sm tracking-wider uppercase transition-all duration-300 ${activeCategory === cat ? 'bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white shadow-[0_0_20px_rgba(255,45,149,0.3)]' : 'bg-[#12121a] text-gray-400 border border-[#2a2a3e] hover:border-[#b829dd]/50 hover:text-white'}`}>{categoryLabels[cat]}</motion.button>
          ))}
          <motion.button whileHover={{ scale: 1.05, rotate: 90 }} whileTap={{ scale: 0.95 }} className="px-3 py-2.5 rounded-full bg-[#12121a] text-gray-400 border border-[#2a2a3e] hover:border-[#00f0ff]/50"><Filter size={16} /></motion.button>
        </motion.div>

        <motion.div key={activeCategory} variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <motion.div key={product.id} variants={cardVariants} onMouseEnter={() => setHoveredId(product.id)} onMouseLeave={() => setHoveredId(null)} className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#12121a] to-[#0a0a0f] border border-[#2a2a3e] hover:border-[#b829dd]/50 transition-all duration-500" style={{ boxShadow: hoveredId === product.id ? '0 0 30px rgba(184,41,221,0.15), 0 20px 60px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.3)' }}>
              {product.badge && <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-[Rajdhani] font-bold text-white tracking-wider" style={{ backgroundColor: product.badgeColor }}>{product.badge}</motion.div>}
              <motion.button whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.8 }} className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#0a0a0f]/70 backdrop-blur-sm border border-[#2a2a3e] flex items-center justify-center text-gray-400 hover:text-[#ff2d95] transition-colors"><Heart size={16} /></motion.button>
              <div className="relative aspect-square overflow-hidden bg-[#0a0a0f]">
                <motion.img src={product.image} alt={product.name} className="w-full h-full object-cover" animate={{ scale: hoveredId === product.id ? 1.1 : 1 }} transition={{ duration: 0.5 }} />
                <motion.div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" animate={{ opacity: hoveredId === product.id ? 1 : 0.6 }} />
                <motion.div className="absolute bottom-4 left-4 right-4 flex gap-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: hoveredId === product.id ? 1 : 0, y: hoveredId === product.id ? 0 : 20 }} transition={{ duration: 0.3 }}>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold text-sm rounded-xl" onClick={() => onAddToCart(product)}><ShoppingCart size={16} />Add to Cart</motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-12 h-12 flex items-center justify-center bg-[#1a1a2e]/90 backdrop-blur-sm border border-[#2a2a3e] text-[#00f0ff] rounded-xl"><Eye size={16} /></motion.button>
                </motion.div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} />)}<span className="text-gray-500 text-xs ml-1 font-[Rajdhani]">{product.rating}</span></div>
                <h3 className="font-[Space_Grotesk] font-semibold text-white text-lg group-hover:text-[#ff2d95] transition-colors duration-300 flex items-center gap-2">{product.name}<ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#ff2d95]" /></h3>
                <p className="text-gray-500 text-sm font-[Rajdhani]">{categoryLabels[product.category] || product.category}</p>
                <div className="flex items-center gap-3 pt-1">
                  <span className="font-[Orbitron] text-xl font-bold text-white">{product.price} BDT</span>
                  {product.originalPrice && <span className="text-gray-500 line-through text-sm font-[Rajdhani]">{product.originalPrice} BDT</span>}
                </div>
              </div>
              <div className="absolute inset-0 shimmer pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-16">
          <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,240,255,0.3)' }} whileTap={{ scale: 0.95 }} onClick={() => onCategoryChange('All')} className="px-10 py-4 border-2 border-[#00f0ff]/40 text-[#00f0ff] font-[Rajdhani] font-bold text-lg rounded-xl hover:bg-[#00f0ff]/10 transition-all duration-300 tracking-wider">VIEW ALL PRODUCTS</motion.button>
        </motion.div>
      </div>
    </section>
  );
}
